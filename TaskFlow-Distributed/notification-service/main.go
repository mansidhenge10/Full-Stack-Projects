
package main

import (
	"encoding/json"
	"log"
	"net/http"
	"sync"
	"time"
)

type Notification struct {
	ID        int       `json:"id"`
	UserID    int       `json:"user_id"`
	Message   string    `json:"message"`
	Type      string    `json:"type"`
	CreatedAt time.Time `json:"created_at"`
}

type HealthResponse struct {
	Status  string `json:"status"`
	Service string `json:"service"`
}

var (
	notifications []Notification
	nextID        = 1
	mu            sync.Mutex
)

func healthHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	response := HealthResponse{
		Status:  "healthy",
		Service: "notification-service",
	}

	json.NewEncoder(w).Encode(response)
}

func notificationHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	switch r.Method {
	case http.MethodPost:
		var notification Notification

		if err := json.NewDecoder(r.Body).Decode(&notification); err != nil {
			http.Error(w, `{"error":"Invalid JSON request"}`, http.StatusBadRequest)
			return
		}

		if notification.UserID <= 0 || notification.Message == "" {
			http.Error(w, `{"error":"user_id and message are required"}`, http.StatusBadRequest)
			return
		}

		mu.Lock()
		notification.ID = nextID
		nextID++
		notification.CreatedAt = time.Now().UTC()
		notifications = append(notifications, notification)
		mu.Unlock()

		log.Printf("Notification created: ID=%d UserID=%d", notification.ID, notification.UserID)

		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(notification)

	case http.MethodGet:
		mu.Lock()
		result := make([]Notification, len(notifications))
		copy(result, notifications)
		mu.Unlock()

		json.NewEncoder(w).Encode(result)

	default:
		w.WriteHeader(http.StatusMethodNotAllowed)
		json.NewEncoder(w).Encode(map[string]string{
			"error": "Method not allowed",
		})
	}
}

func main() {
	mux := http.NewServeMux()

	mux.HandleFunc("/health", healthHandler)
	mux.HandleFunc("/notifications", notificationHandler)

	server := &http.Server{
		Addr:         ":8003",
		Handler:      mux,
		ReadTimeout:  5 * time.Second,
		WriteTimeout: 10 * time.Second,
	}

	log.Println("Notification Service running on port 8003")

	if err := server.ListenAndServe(); err != nil {
		log.Fatal(err)
	}
}

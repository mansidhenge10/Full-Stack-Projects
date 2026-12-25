package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestHealthHandler(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/health", nil)
	recorder := httptest.NewRecorder()

	healthHandler(recorder, req)

	if recorder.Code != http.StatusOK {
		t.Fatalf("Expected 200, got %d", recorder.Code)
	}
}

func TestCreateNotification(t *testing.T) {
	mu.Lock()
	notifications = nil
	nextID = 1
	mu.Unlock()

	body := `{"user_id":1,"message":"Test notification","type":"test"}`

	req := httptest.NewRequest(
		http.MethodPost,
		"/notifications",
		strings.NewReader(body),
	)

	recorder := httptest.NewRecorder()
	notificationHandler(recorder, req)

	if recorder.Code != http.StatusCreated {
		t.Fatalf("Expected 201, got %d", recorder.Code)
	}

	var result Notification

	if err := json.NewDecoder(recorder.Body).Decode(&result); err != nil {
		t.Fatal(err)
	}

	if result.ID != 1 || result.UserID != 1 {
		t.Fatalf("Unexpected notification: %+v", result)
	}
}

func TestGetNotifications(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/notifications", nil)
	recorder := httptest.NewRecorder()

	notificationHandler(recorder, req)

	if recorder.Code != http.StatusOK {
		t.Fatalf("Expected 200, got %d", recorder.Code)
	}
}
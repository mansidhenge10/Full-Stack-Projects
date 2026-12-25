
FROM golang:1.27-alpine

WORKDIR /app

COPY go.mod ./
RUN go mod download

COPY . .

EXPOSE 8003

CMD ["go", "run", "."]

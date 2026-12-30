package main

import (
	"encoding/json"
	"net/http"
	"strconv"
	"sync"
	"time"
)

type Order struct {
	ID    string `json:"id"`
	Total int    `json:"totalCents"`
	owner string
}

var mu sync.Mutex
var orders = make(map[string]Order)

func create(w http.ResponseWriter, r *http.Request) {
	user := Identity(w, r)
	if user == "" {
		return
	}

	var input struct {
		ProductID string
		Quantity  int
	}
	err := json.NewDecoder(r.Body).Decode(&input)
	if err != nil || input.ProductID != "book" || input.Quantity < 1 || input.Quantity > 10 {
		JSON(w, 400, map[string]string{"error": "invalid order"})
		return
	}

	mu.Lock()
	defer mu.Unlock()
	id := strconv.Itoa(len(orders) + 1)
	order := Order{ID: id, Total: input.Quantity * 2900, owner: user}
	orders[id] = order
	Created()
	JSON(w, 201, order)
}

func read(w http.ResponseWriter, r *http.Request) {
	user := Identity(w, r)
	if user == "" {
		return
	}
	mu.Lock()
	order, ok := orders[r.PathValue("id")]
	mu.Unlock()
	if !ok || order.owner != user {
		JSON(w, 404, map[string]string{"error": "not found"})
		return
	}
	JSON(w, 200, order)
}

func product(w http.ResponseWriter, r *http.Request) {
	if !TryStart() {
		JSON(w, 503, map[string]string{"error": "busy"})
		return
	}
	time.Sleep(Delay)
	Finish()
	JSON(w, 200, map[string]any{"id": "book", "priceCents": 2900})
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /products/book", product)
	mux.HandleFunc("POST /session", Login)
	mux.HandleFunc("POST /private/orders", create)
	mux.HandleFunc("GET /private/orders/{id}", read)
	Run(mux)
}

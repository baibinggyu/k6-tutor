package main

import (
	"encoding/json"
	"net/http"
	"strconv"
	"sync"
)

type Order struct {
	ID    string `json:"id"`
	Total int    `json:"totalCents"`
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

	// 同一用户的同一幂等键只允许创建一次。
	key := r.Header.Get("Idempotency-Key")
	if key == "" {
		w.WriteHeader(400)
		return
	}
	scope := user + "/" + key
	if old, ok := orders[scope]; ok {
		if old.Total != input.Quantity*2900 {
			JSON(w, 409, map[string]string{"error": "conflict"})
			return
		}
		JSON(w, 200, old)
		return
	}
	id := strconv.Itoa(len(orders) + 1)
	order := Order{ID: id, Total: input.Quantity * 2900}
	orders[scope] = order
	Created()
	JSON(w, 201, order)
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("POST /session", Login)
	mux.HandleFunc("POST /private/orders", create)
	Run(mux)
}

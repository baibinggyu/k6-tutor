package main

import (
	"encoding/json"
	"net/http"
	"strconv"
	"sync/atomic"
)

var nextID atomic.Int64

func create(w http.ResponseWriter, r *http.Request) {
	var input struct {
		ProductID string
		Quantity  int
	}
	err := json.NewDecoder(r.Body).Decode(&input)
	if err != nil || input.ProductID != "book" || input.Quantity < 1 || input.Quantity > 10 {
		JSON(w, 400, map[string]string{"error": "invalid order"})
		return
	}

	id := strconv.FormatInt(nextID.Add(1), 10)
	Created()
	JSON(w, 201, map[string]any{"id": id, "totalCents": input.Quantity * 2900})
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("POST /orders", create)
	Run(mux)
}

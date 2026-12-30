package main

import (
	"net/http"
	"time"
)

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
	Run(mux)
}

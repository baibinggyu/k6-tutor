package main

import (
	"net/http"
)

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /products/book", func(w http.ResponseWriter, r *http.Request) {
		JSON(w, 200, map[string]any{"id": "book", "priceCents": 2900})
	})
	Run(mux)
}

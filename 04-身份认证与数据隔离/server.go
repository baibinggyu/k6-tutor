package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net"
	"net/http"
	"os"
	"runtime"
	"sync"
	"time"
)

func JSON(w http.ResponseWriter, status int, body any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(body)
}

func Run(mux *http.ServeMux) {
	addr := "127.0.0.1:8080"
	if os.Getenv("K6_AUTO") == "1" {
		addr = "127.0.0.1:0"
		mux.HandleFunc("GET /_stats", stats)
	}
	ln, err := net.Listen("tcp", addr)
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println("http://" + ln.Addr().String())
	log.Fatal(http.Serve(ln, mux))
}

var statsMu sync.Mutex
var active, peak, completed, rejected, orderCount int

func Created() {
	statsMu.Lock()
	orderCount++
	statsMu.Unlock()
}

func stats(w http.ResponseWriter, r *http.Request) {
	var mem runtime.MemStats
	runtime.ReadMemStats(&mem)
	statsMu.Lock()
	sample := map[string]any{
		"time": time.Now().UTC(), "peak": peak, "completed": completed, "rejected": rejected,
		"orders": orderCount, "heapKiB": mem.HeapAlloc / 1024,
	}
	peak, completed, rejected = active, 0, 0
	statsMu.Unlock()
	JSON(w, 200, sample)
}

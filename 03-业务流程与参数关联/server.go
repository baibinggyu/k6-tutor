package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net"
	"net/http"
	"os"
	"runtime"
	"strconv"
	"sync"
	"time"
)

func JSON(w http.ResponseWriter, status int, body any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(body)
}

func setting(name string, fallback, max int) int {
	if os.Getenv(name) == "" {
		return fallback
	}
	n, err := strconv.Atoi(os.Getenv(name))
	if err != nil || n < 1 || n > max {
		log.Fatalf("%s 应在 1 到 %d 之间", name, max)
	}
	return n
}

var Capacity = setting("CAPACITY", 5, 100)
var Delay = time.Duration(setting("DELAY_MS", 80, 2000)) * time.Millisecond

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

// TryStart 尝试占用一个商品查询槽位。
func TryStart() bool {
	statsMu.Lock()
	defer statsMu.Unlock()
	if active >= Capacity {
		rejected++
		return false
	}
	active++
	peak = max(peak, active)
	return true
}

func Finish() {
	statsMu.Lock()
	active--
	completed++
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

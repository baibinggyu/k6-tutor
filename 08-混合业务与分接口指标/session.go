package main

import (
	"crypto/rand"
	"fmt"
	"net/http"
	"sync"
)

// 本地教学身份，令牌只在本次进程中有效。
var users sync.Map

func Login(w http.ResponseWriter, r *http.Request) {
	user := r.Header.Get("X-Demo-User")
	if user != "alice" && user != "bob" {
		JSON(w, 401, struct{}{})
		return
	}
	buf := make([]byte, 16)
	if _, err := rand.Read(buf); err != nil {
		w.WriteHeader(500)
		return
	}
	token := fmt.Sprintf("%x", buf)
	users.Store("Bearer "+token, user)
	JSON(w, 200, map[string]string{"token": token})
}

func Identity(w http.ResponseWriter, r *http.Request) string {
	user, ok := users.Load(r.Header.Get("Authorization"))
	if !ok {
		JSON(w, 401, struct{}{})
		return ""
	}
	return user.(string)
}

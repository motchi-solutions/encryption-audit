package main

import (
	"crypto/md5"
	"crypto/rsa"
	"crypto/sha256"
	"crypto/tls"
)

func run() {
	cfg := &tls.Config{InsecureSkipVerify: true, MinVersion: tls.VersionTLS10}
	key, _ := rsa.GenerateKey(rand.Reader, 1024)
	_ = cfg
	_ = key
}

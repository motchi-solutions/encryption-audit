package main

func newClient() {
	cfg := &tls.Config{InsecureSkipVerify: true}
	_ = cfg
}

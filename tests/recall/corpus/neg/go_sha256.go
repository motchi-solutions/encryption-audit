package x
import "crypto/sha256"
func h(b []byte) [32]byte { return sha256.Sum256(b) }

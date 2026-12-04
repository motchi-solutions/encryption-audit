package x
import ("crypto/ecdsa"; "crypto/elliptic"; "crypto/rand")
var _, _ = ecdsa.GenerateKey(elliptic.P256(), rand.Reader)

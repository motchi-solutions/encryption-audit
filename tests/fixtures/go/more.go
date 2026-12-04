import "crypto/sha1"
import "crypto/des"
import "golang.org/x/crypto/bcrypt"
import "golang.org/x/crypto/blowfish"
import "math/rand"
func more() {
	k0, _ := rsa.GenerateKey(rand.Reader, 2048)
	ct, _ := rsa.EncryptOAEP(h, rand.Reader, pub, msg, nil)
	ct2, _ := rsa.EncryptPKCS1v15(rand.Reader, pub, msg)
	sig, _ := ecdsa.SignASN1(rand.Reader, priv, digest)
	k, _ := ecdh.X25519().GenerateKey(rand.Reader)
	g, _ := cipher.NewGCM(block)
	c := cipher.NewCBCEncrypter(block, ivBytes)
	cfg2 := tls.Config{CipherSuites: []uint16{tls.TLS_RSA_WITH_RC4_128_SHA}}
	cb := ssh.InsecureIgnoreHostKey()
}

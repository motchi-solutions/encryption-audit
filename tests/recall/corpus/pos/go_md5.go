package x
import "crypto/md5"
func h(b []byte) []byte { s := md5.Sum(b); return s[:] }

let digest = Insecure.MD5.hash(data: data)
let key = P256.Signing.PrivateKey()
let box = try AES.GCM.seal(msg, using: k)

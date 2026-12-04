from Crypto.Cipher import AES
iv = b'0000000000000000'
c = AES.new(key, AES.MODE_CBC, iv)

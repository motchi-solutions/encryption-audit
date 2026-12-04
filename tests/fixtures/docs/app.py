import hashlib
import ssl
from Crypto.Cipher import AES

stored = hashlib.md5(password.encode()).hexdigest()
cipher = AES.new(key, AES.MODE_ECB)
ctx = ssl.SSLContext(ssl.PROTOCOL_TLSv1)

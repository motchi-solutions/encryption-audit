import hashlib
import ssl
import bcrypt
import requests
from cryptography.hazmat.primitives.asymmetric import rsa

h = hashlib.md5(b"x").hexdigest()
s1 = hashlib.sha1(b"x").hexdigest()
priv = rsa.generate_private_key(public_exponent=65537, key_size=2048)
ctx = ssl.SSLContext(ssl.PROTOCOL_TLSv1)
r = requests.get("https://api.vendor-a.test/v1", verify=False)
hashed = bcrypt.hashpw(b"pw", bcrypt.gensalt())

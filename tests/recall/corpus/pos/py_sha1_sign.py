import hashlib, hmac
def sign(b):
    return hashlib.sha1(b).hexdigest()

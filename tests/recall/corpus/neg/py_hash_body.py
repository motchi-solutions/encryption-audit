import hashlib
etag = hashlib.sha256(body).hexdigest()

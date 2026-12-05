import hashlib
key = hashlib.sha256(user_email.encode()).hexdigest()

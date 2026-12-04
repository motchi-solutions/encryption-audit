import jwt
data = jwt.decode(tok, options={'verify_signature': False})

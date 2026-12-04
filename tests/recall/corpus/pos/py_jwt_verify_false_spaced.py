import jwt
claims = jwt.decode(token, verify = False)

const a = jwt.sign(payload, secret, { algorithm: 'HS256' });
const b = jwt.verify(token, key, { algorithms: ['none'] });
const c = jwt.sign(payload, pem, { algorithm: 'RS256' });
const jwksUri = "https://login.vendor-b.test/.well-known/jwks.json";
const sig = crypto.createHmac('sha1', secret).update(body).digest('hex');
const sig2 = crypto.createHmac('sha256', secret).update(body).digest('hex');

const crypto = require('crypto');
// plain hash of a client address: reversible by trying every IPv4 address
const visitor = crypto.createHash('sha256')
  .update(req.ip)
  .digest('hex');
const mailKey = crypto.createHash('sha256').update(user.email).digest('hex');
// keyed: not a finding
const keyed = crypto.createHmac('sha256', process.env.HASH_KEY).update(req.ip).digest('hex');
// weak hash, but only an ETag for caching
const etag = crypto.createHash('sha1').update(body).digest('hex'); // etag for the cache
// a documented public Cloudflare Turnstile test secret: not a finding
const turnstileSecret = "1x0000000000000000000000000000000AA";
// the hashed value is a variable, not named ip: the code around it shows it is a rate-limit identifier
const rateIdentifier = clientAddress ?? "unknown";
const rateKey = crypto.createHash('sha256').update(rateIdentifier).digest('hex');

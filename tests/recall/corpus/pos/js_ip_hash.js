const c = require('crypto');
const id = c.createHash('sha256')
  .update(req.ip)
  .digest('hex');

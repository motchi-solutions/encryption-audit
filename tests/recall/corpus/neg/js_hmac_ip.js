const c = require('crypto');
const id = c.createHmac('sha256', process.env.HASH_KEY).update(req.ip).digest('hex');

const h = crypto.createHmac('md5', s).update(b).digest('hex');
const d = jwt.decode(t, { verify_signature: false });
const cfg = "https://id.vendor-b.test/.well-known/openid-configuration";
const opts = { pubKeyCredParams: [{ type: "public-key", alg: -7 }] };

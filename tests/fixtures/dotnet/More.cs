var sha1 = SHA1.Create();
var ecdsa = ECDsa.Create();
var dh = ECDiffieHellman.Create();
var enc = rsa.Encrypt(data, RSAEncryptionPadding.Pkcs1);
ServicePointManager.ServerCertificateValidationCallback += (s, c, ch, e) => true;
var kdf = new Rfc2898DeriveBytes(pw, salt, 600000);

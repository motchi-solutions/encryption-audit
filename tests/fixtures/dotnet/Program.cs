var md5 = MD5.Create();
using var rsa = RSA.Create(1024);
ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls11;
var aes = Aes.Create();
var tokenRng = new Random();

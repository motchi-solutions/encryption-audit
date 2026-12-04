<?php
openssl_sign($data, $sig, $key);
openssl_public_encrypt($d, $out, $k, OPENSSL_PKCS1_PADDING);
$x = mcrypt_encrypt(MCRYPT_RIJNDAEL_128, $k, $d, 'cbc');
$h = sodium_crypto_pwhash($pw, $salt, 2, 67108864, $alg);
curl_setopt($c, CURLOPT_SSLVERSION, CURL_SSLVERSION_TLSv1_0);

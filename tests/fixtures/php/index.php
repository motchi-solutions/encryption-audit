<?php
$h = md5($password);
$ok = password_hash($pw, PASSWORD_ARGON2ID);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
$token = rand();

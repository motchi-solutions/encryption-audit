let c = CCCrypt(kCCEncrypt, kCCAlgorithmDES, kCCOptionECBMode, k, n, nil, d, l, o, s, &m)
let q = [kSecAttrKeyType: kSecAttrKeyTypeRSA]
let a = [kSecAttrAccessible: kSecAttrAccessibleAlways]
let p = kSSLProtocol3

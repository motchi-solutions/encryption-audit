from Crypto.Cipher import AES
def enc(k,d):
    return AES.new(k, AES.MODE_ECB).encrypt(d)

from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import os
n = os.urandom(12)
c = AESGCM(key).encrypt(n, d, None)

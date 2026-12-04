resource "vault_transit_secret_backend_key" "k" {
  type = "rsa-4096"
}

resource "vault_transit_secret_backend_key" "d" {
  type = "aes256-gcm96"
}

resource "vault_pki_secret_backend_role" "r" {
  key_type = "rsa"
  key_bits = 1024
}

resource "aws_secretsmanager_secret" "s" {
  name = "app/example"
}

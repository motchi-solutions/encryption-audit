resource "aws_kms_key" "sign" {
  customer_master_key_spec = "RSA_2048"
}

resource "aws_kms_key" "data" {
  customer_master_key_spec = "SYMMETRIC_DEFAULT"
}

resource "aws_kms_key" "pq" {
  customer_master_key_spec = "ML_DSA_65"
}

resource "cloudflare_zone_settings_override" "z" {
  settings {
    min_tls_version = "1.0"
  }
}

resource "google_kms_crypto_key_version" "g" {
  algorithm = "RSA_SIGN_PKCS1_2048_SHA256"
}

resource "azurerm_key_vault_key" "a" {
  key_type = "RSA"
}

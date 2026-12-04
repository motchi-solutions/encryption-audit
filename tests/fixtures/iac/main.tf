resource "tls_private_key" "ca" {
  algorithm = "RSA"
  rsa_bits  = 1024
}

resource "aws_acm_certificate" "site" {
  domain_name = "site.vendor-a.test"
  key_algorithm = "EC_prime256v1"
}

resource "aws_lb_listener" "https" {
  ssl_policy = "ELBSecurityPolicy-TLS-1-1-2017-01"
}

resource "aws_lb_listener" "https2" {
  ssl_policy = "ELBSecurityPolicy-TLS13-1-2-2021-06"
}

resource "aws_cloudfront_distribution" "cdn" {
  viewer_certificate {
    minimum_protocol_version = "TLSv1"
  }
}

resource "aws_lb_listener" "https3" {
  ssl_policy = "ELBSecurityPolicy-TLS13-1-2-PQ-FIXTURE"
}

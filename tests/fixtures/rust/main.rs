use sha1::Sha1;
use ring::aead::AES_256_GCM;
use ed25519_dalek::Signer;
fn client() {
    let c = reqwest::Client::builder().danger_accept_invalid_certs(true).build();
}

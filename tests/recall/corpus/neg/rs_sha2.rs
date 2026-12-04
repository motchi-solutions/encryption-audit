use sha2::{Sha256, Digest};
fn f(b:&[u8]){ let _ = Sha256::digest(b); }

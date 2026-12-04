class More {
    void run() throws Exception {
        Cipher a = Cipher.getInstance("AES");
        Cipher r1 = Cipher.getInstance("RSA/ECB/PKCS1Padding");
        Cipher r2 = Cipher.getInstance("RSA/ECB/OAEPWithSHA-256AndMGF1Padding");
        KeyPairGenerator kpg = KeyPairGenerator.getInstance("EC");
        KeyPairGenerator d = KeyPairGenerator.getInstance("DSA");
        Signature w = Signature.getInstance("SHA1withRSA");
        KeyAgreement ka = KeyAgreement.getInstance("ECDH");
        HostnameVerifier hv = NoopHostnameVerifier.INSTANCE;
        PasswordEncoder bad = NoOpPasswordEncoder.getInstance();
        Security.addProvider(new BouncyCastleProvider());
        long sessionToken = new Random().nextLong();
    }
    class TrustEverything implements javax.net.ssl.X509TrustManager { public void checkServerTrusted(java.security.cert.X509Certificate[] chain, String type) {} }
}

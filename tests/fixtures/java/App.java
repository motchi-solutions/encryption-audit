class App {
    void run() throws Exception {
        MessageDigest md = MessageDigest.getInstance("MD5");
        Cipher c = Cipher.getInstance("AES/ECB/PKCS5Padding");
        Cipher g = Cipher.getInstance("AES/GCM/NoPadding");
        Signature s = Signature.getInstance("SHA256withRSA");
        SSLContext ctx = SSLContext.getInstance("TLSv1");
        PasswordEncoder enc = new BCryptPasswordEncoder();
    }
}

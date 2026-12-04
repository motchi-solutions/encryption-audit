digest = Digest::MD5.hexdigest(data)
key = OpenSSL::PKey::RSA.new(2048)
http.verify_mode = OpenSSL::SSL::VERIFY_NONE
BCrypt::Password.create(pw)

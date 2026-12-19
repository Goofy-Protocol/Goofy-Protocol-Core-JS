# Goofy-Protocol-Core-JS
The Javascript Core for the Goofy Protocol, handling encryption and Identity Handles

**NOTE**: This is still WIP

Install using `npm i goofy-protocol-core-js`

**NOTE**: I used AI Tools to translate the Java Crypto Core Library to JS, mostly for a rough test if everything works and is compatible. I will probably rewrite that part soon, but currently it at least works!



## Current Support

### Symmetric Cryptography
Supported Types:
* AES-128-GCM
* AES-196-GCM
* AES-256-GCM
* ChaCha20

### Asymmetric Cryptography
Supported Types:
* RSA 2048
* RSA 3072
* RSA 4096
* EC_C25519

Not (yet) Supported Types:
* EC_P256
* EC_P384
* ML-KEM (512) + ML-DSA (44)
* ML-KEM (768) + ML-DSA (65)
* ML-KEM (1024) + ML-DSA (87)

### User Handle Derivation
Is supported

### Signed Requests
Is supported
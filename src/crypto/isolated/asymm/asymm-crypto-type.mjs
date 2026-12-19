const types = {
    RSA_2048: { name: "RSA_2048", value: 0x0100 },
    RSA_3072: { name: "RSA_3072", value: 0x0101 },
    RSA_4096: { name: "RSA_4096", value: 0x0102 },

    EC_P256: { name: "EC_P256", value: 0x0200 },
    EC_P384: { name: "EC_P384", value: 0x0201 },
    EC_C25519: { name: "EC_C25519", value: 0x0210 },

    MLKEMDSA_512_44: { name: "MLKEMDSA_512_44", value: 0x0300 },
    MLKEMDSA_768_65: { name: "MLKEMDSA_768_65", value: 0x0301 },
    MLKEMDSA_1024_87: { name: "MLKEMDSA_1024_87", value: 0x0302 },
};

export const AsymmCryptoType = Object.freeze({
    ...types,
    DEFAULT: types.EC_C25519,
    TYPES: Object.freeze([
        types.RSA_2048,
        types.RSA_3072,
        types.RSA_4096,
        types.EC_C25519,
    ]),

    fromValue(value) {
        const type = Object.values(types).find(t => t.value === value);
        if (type) return type;
        throw new Error(`Unknown AsymmCryptoType value: ${value}`);
    },
});
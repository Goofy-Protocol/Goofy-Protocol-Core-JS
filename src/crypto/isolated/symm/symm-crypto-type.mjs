const types = {
    AES_GCM_128: { name: "AES_GCM_128", value: 0x0100 },
    AES_GCM_192: { name: "AES_GCM_192", value: 0x0101 },
    AES_GCM_256: { name: "AES_GCM_256", value: 0x0102 },
    CHACHA_20: { name: "CHACHA_20", value: 0x0200 },
};

export const SymmCryptoType = Object.freeze({
    ...types,
    DEFAULT: types.AES_GCM_256,
    TYPES: Object.freeze([
        types.AES_GCM_128,
        types.AES_GCM_192,
        types.AES_GCM_256,
        types.CHACHA_20,
    ]),

    fromValue(value) {
        const type = Object.values(types).find(t => t.value === value);
        if (type) return type;
        throw new Error(`Unknown SymmCryptoType value: ${value}`);
    },
});
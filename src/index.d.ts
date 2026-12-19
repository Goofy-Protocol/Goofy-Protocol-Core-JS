export class AsymmCryptoType {
    static readonly RSA_2048: AsymmCryptoType;
    static readonly RSA_3072: AsymmCryptoType;
    static readonly RSA_4096: AsymmCryptoType;
    static readonly EC_C25519: AsymmCryptoType;

    static readonly DEFAULT: AsymmCryptoType;
    static readonly TYPES: readonly AsymmCryptoType[];

    static fromValue(val: string): AsymmCryptoType;

    public readonly name: string;
    public readonly value: number;
}

export class SymmCryptoType {
    static readonly AES_GCM_128: SymmCryptoType;
    static readonly AES_GCM_192: SymmCryptoType;
    static readonly AES_GCM_256: SymmCryptoType;
    static readonly CHACHA_20: SymmCryptoType;

    static readonly DEFAULT: SymmCryptoType;
    static readonly TYPES: readonly SymmCryptoType[];

    static fromValue(val: string): SymmCryptoType;

    public readonly name: string;
    public readonly value: number;
}

// export interface AsymmPubKeyPair {
//     sigKey: Uint8Array;
//     encKey: Uint8Array;
//     encSig: Uint8Array | null;
//     type: AsymmCryptoType;
//     serialize(): string;
// }
//
// export interface AsymmPrivKeyPair {
//     sigKey: Uint8Array;
//     encKey: Uint8Array;
//     type: AsymmCryptoType;
//     serialize(): string;
// }
//
// export interface AsymmFullKeyPair {
//     pub: AsymmPubKeyPair;
//     priv: AsymmPrivKeyPair;
// }

export interface AsymmFullJsonKeypair {
    pub: string;
    priv: string;
}

// export interface SignedRequest {
//     pubSplitKey: AsymmPubKeyPair;
//     handle: Handle;
//     signature: EncodedSignature;
//     uniqueId: bigint;
//     validUntil: Date;
//     method: HttpMethod;
//     pathHash: Uint8Array;
//     bodyHash: Uint8Array;
// }

export interface FullHandle {
    handle: Handle;
    optDomain: string;
}

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
export type Handle = string;
export type SecretString = string;
export type EncodedString = string;
export type EncodedSignature = string;

export const ENC_DELIMITER: string;

export const DEFAULT_ITERATIONS: number;
export const DEFAULT_DETERMINISTIC_SALT: string;

export const DEFAULT_HANDLE_ROOT_ITERATIONS: number;
export const DEFAULT_HANDLE_WORD_ITERATIONS: number;
export const DEFAULT_HANDLE_ROOT_SALT: string;
export const DEFAULT_HANDLE_WORD_SALT: string;
export const DEF_DOMAIN_SEPARATOR: string;

export function symmSecretFromSecret(
    secret: string,
    salt: string,
    size: number,
    iterations?: number
): Promise<Uint8Array>;

export function sha256(
    inputBytesOrString: Uint8Array | string
): Promise<Uint8Array>;


export class AsymmPubKeyPair {
    constructor(
        sigKey: Uint8Array,
        encKey: Uint8Array,
        encSig: Uint8Array | null,
        type: AsymmCryptoType
    );

    sigKey: Uint8Array;
    encKey: Uint8Array;
    encSig: Uint8Array | null;
    type: AsymmCryptoType;

    static parse(value: string): AsymmPubKeyPair;
    serialize(): string;
    isSigValid(cryptoImpl: AsymmCrypto): Promise<boolean>;
}

export class AsymmPrivKeyPair {
    constructor(
        sigKey: Uint8Array,
        encKey: Uint8Array,
        type: AsymmCryptoType
    );

    sigKey: Uint8Array;
    encKey: Uint8Array;
    type: AsymmCryptoType;

    static parse(value: string): AsymmPrivKeyPair;
    serialize(): string;
}

export class AsymmFullKeyPair {
    constructor(pub: AsymmPubKeyPair, priv: AsymmPrivKeyPair);

    pub: AsymmPubKeyPair;
    priv: AsymmPrivKeyPair;

    static fromParts(
        pubSigKey: Uint8Array,
        pubEncKey: Uint8Array,
        privSigKey: Uint8Array,
        privEncKey: Uint8Array,
        cryptoImpl: AsymmCrypto,
        type: AsymmCryptoType
    ): Promise<AsymmFullKeyPair>;

    static fromSplitKeys(
        pubSplitKey: string,
        privSplitKey: string
    ): AsymmFullKeyPair;
}

export class AsymmCrypto {
    getTypes(): AsymmCryptoType[];

    checkPubKeyPair(
        pubKeyPair: AsymmPubKeyPair,
        type: AsymmCryptoType
    ): Promise<boolean>;

    // The implementation of generateKeypair isn't included here,
    // so its exact return type should be confirmed from that implementation.
    generateKeypair(type: AsymmCryptoType): Promise<AsymmFullKeyPair>;

    encrypt(
        data: Uint8Array,
        pubEncKey: Uint8Array,
        type: AsymmCryptoType
    ): Promise<Uint8Array>;

    decrypt(
        data: Uint8Array,
        privEncKey: Uint8Array,
        type: AsymmCryptoType
    ): Promise<Uint8Array>;

    sign(
        data: Uint8Array,
        privSigKey: Uint8Array,
        type: AsymmCryptoType
    ): Promise<Uint8Array>;

    verify(
        data: Uint8Array,
        sig: Uint8Array | null,
        pubSigKey: Uint8Array,
        type: AsymmCryptoType
    ): Promise<boolean>;
}

export function b64uEncode(bytes: Uint8Array): string;
export function b64uDecode(value: string): Uint8Array;



export class GlobAsymmCrypto {
    static readonly DEFAULT_TYPE: AsymmCryptoType;

    constructor();

    getTypes(): AsymmCryptoType[];
    forType(type: AsymmCryptoType): AsymmCrypto | null;

    checkPublicSplitKey(pubSplitKey: string): Promise<boolean>;

    generateKeypair(
        type?: AsymmCryptoType
    ): Promise<AsymmFullKeyPair>;

    encryptRaw(
        dataBytes: Uint8Array,
        pubSplitKey: string
    ): Promise<Uint8Array>;

    decryptRaw(
        dataBytes: Uint8Array,
        privSplitKey: string
    ): Promise<Uint8Array>;

    encrypt(
        dataBytes: Uint8Array,
        pubSplitKey: string
    ): Promise<string>;

    decrypt(
        dataB64Url: string,
        privSplitKey: string
    ): Promise<Uint8Array>;

    encryptStr(str: string, pubSplitKey: string): Promise<string>;
    decryptStr(dataB64Url: string, privSplitKey: string): Promise<string>;

    signRaw(
        dataBytes: Uint8Array,
        privSplitKey: string
    ): Promise<Uint8Array>;

    verifyRaw(
        dataBytes: Uint8Array,
        sigBytes: Uint8Array,
        pubSplitKey: string
    ): Promise<boolean>;

    sign(dataBytes: Uint8Array, privSplitKey: string): Promise<string>;

    verify(
        dataBytes: Uint8Array,
        sigB64Url: string,
        pubSplitKey: string
    ): Promise<boolean>;

    signStr(str: string, privSplitKey: string): Promise<string>;

    verifyStr(
        str: string,
        sigB64Url: string,
        pubSplitKey: string
    ): Promise<boolean>;
}


export class GlobSymmCrypto {
    static readonly DEFAULT_TYPE: SymmCryptoType;

    static readonly ParsedEncData: {
        new (data: Uint8Array, type: SymmCryptoType): {
            data: Uint8Array;
            type: SymmCryptoType;
            serialize(): string;
        };
        parse(value: string): {
            data: Uint8Array;
            type: SymmCryptoType;
            serialize(): string;
        };
    };

    constructor();

    getTypes(): SymmCryptoType[];

    // The concrete AES and ChaCha20 implementations aren't included here.
    forType(type: SymmCryptoType): any | null;

    encryptStr(
        data: string,
        secret: string,
        type?: SymmCryptoType
    ): Promise<string>;

    decryptStr(
        data: string,
        secret: string
    ): Promise<string | null>;

    encrypt(
        dataBytes: Uint8Array,
        secret: string,
        type?: SymmCryptoType
    ): Promise<string>;

    decrypt(
        data: string,
        secret: string
    ): Promise<Uint8Array | null>;

    encryptRaw(
        dataBytes: Uint8Array,
        secret: string,
        type?: SymmCryptoType
    ): Promise<Uint8Array>;

    decryptRaw(
        dataBytes: Uint8Array,
        secret: string
    ): Promise<Uint8Array | null>;
}

export class HandleCrypto {
    static stripPotentialDomainFromHandle(handle: string): string;

    constructor(handleCryptoHelper: any, config?: any);

    reloadUserKeyToHandle(): void;
    reloadGeneralKeyToHandle(): void;
    generateHandleToKeyMapping(): void;

    addUserKeyToHandle(
        pubSplitKey: string,
        handle: string
    ): Promise<void>;

    addGeneralKeyToHandle(
        pubSplitKey: string,
        handle: string
    ): Promise<void>;

    verifyKeyAndHandleFromPair(
        pubSplitKeyPair: AsymmPubKeyPair,
        handle: string
    ): Promise<boolean>;

    verifyKeyAndHandle(
        pubSplitKey: string,
        handle: string,
        useCache?: boolean
    ): Promise<boolean>;

    deriveHandle(
        pubSplitKeyOrPair: string | AsymmPubKeyPair
    ): Promise<string | null | undefined>;

    _internalDeriveHandle(pubSplitKey: string): Promise<string>;

    getPublicSplitKeyFromHandle(
        handle: string
    ): Promise<string | null | undefined>;
}

export class SampleHandleHelper {
    constructor();

    loadWordList(): string[];

    loadPersistedKeyToHandleMapCache(): Map<string, string>;

    addPersistedKeyToHandleMapping(
        pubSplitKey: string,
        handle: string
    ): boolean;

    loadUserKeyToHandleMap(): Map<string, string>;

    lookupPubSplitKeyForHandleExternally(
        handle: string
    ): Promise<string | null>;

    static stripPotentialDomainFromHandle(handle: string): string;

    static getPotentialDomainFromHandle(
        handle: string
    ): string | null;
}

export class BasicRequestValidator {
    static readonly DEF_MAX_VALIDITY_GRACE_PERIOD: number;
    static readonly DEF_MAX_VALIDITY_FUTURE: number;
    static readonly DEF_MAX_USED_IDS: number;

    readonly usedIds: Set<bigint | number>;

    constructor();

    isUniqueIdValid(uniqueId: bigint | number): boolean;
    invalidateUniqueId(uniqueId: bigint | number): boolean;
    isValidUntilValid(validUntil: Date | number): boolean;
}




export class PubSplitKeyNotFound extends Error {
    constructor(handle: string | null);
    handle: string | null;
}

export type SignedRequestValidityValue =
    | "VALID"
    | "MISSING_PARTS"
    | "INVALID_HASH_SIZE"
    | "INVALID_TIME"
    | "INVALID_ID"
    | "HANDLE_MISMATCH"
    | "INVALID_SIGNATURE";

export class SignedRequest {
    static readonly EMPTY_BODY_VAL: Uint8Array;
    static readonly DEF_HASH_SIZE: number;
    static readonly DEF_SEPARATOR: string;
    static readonly DEF_MAX_VALIDITY: number;

    static readonly SignedRequestValidity: Readonly<{
        VALID: "VALID";
        MISSING_PARTS: "MISSING_PARTS";
        INVALID_HASH_SIZE: "INVALID_HASH_SIZE";
        INVALID_TIME: "INVALID_TIME";
        INVALID_ID: "INVALID_ID";
        HANDLE_MISMATCH: "HANDLE_MISMATCH";
        INVALID_SIGNATURE: "INVALID_SIGNATURE";
    }>;

    constructor(
        pubSplitKey: string,
        handle: string,
        signature: EncodedSignature,
        uniqueId: bigint,
        validUntil: Date,
        method: HttpMethod,
        pathHash: Uint8Array,
        bodyHash: Uint8Array
    );

    pubSplitKey: string;
    handle: string;
    signature: EncodedSignature;
    uniqueId: bigint;
    validUntil: Date;
    method: HttpMethod;
    pathHash: Uint8Array;
    bodyHash: Uint8Array;

    /**
     * The current implementation returns a status for invalid cases,
     * but falls through without returning a value for the valid case.
     */
    isValid(
        handleCrypto: HandleCrypto | null,
        validator: BasicRequestValidator | null
    ): SignedRequestValidityValue | undefined;

    isValidAsync(
        handleCrypto: HandleCrypto | null,
        validator: BasicRequestValidator | null
    ): Promise<SignedRequestValidityValue>;

    static _b64UrlEncode(bytes: Uint8Array): string;
    static _randomUniqueId(): bigint;

    static fromParts(
        keypair: AsymmFullKeyPair,
        method: HttpMethod,
        path: string | Uint8Array,
        body: string | Uint8Array | null,
        handleCrypto: HandleCrypto
    ): Promise<SignedRequest>;

    static hasAllRequestHeaders(headers: Pick<Headers, "has">): boolean;

    static fromRequestHeaders(
        headers: Pick<Headers, "get">,
        method: HttpMethod,
        path: string | Uint8Array,
        body: string | Uint8Array | null,
        handleCrypto: HandleCrypto
    ): Promise<SignedRequest>;

    static fromRequestHeadersSimple(
        headers: Pick<Headers, "get">,
        method: HttpMethod,
        path: string | Uint8Array,
        handleCrypto: HandleCrypto
    ): Promise<SignedRequest>;

    static fromPartsSimple(
        keypair: AsymmFullKeyPair,
        method: HttpMethod,
        path: string | Uint8Array,
        handleCrypto: HandleCrypto
    ): Promise<SignedRequest>;

    toHeadersWithPubKey(): Map<string, string>;
    toHeadersWithHandle(optHandleDomain?: string | null): Map<string, string>;
}


export class EC_X extends AsymmCrypto {

}

export class RSA extends AsymmCrypto {

}

export class AES  {

}

export class ChaCha20  {

}

import { SupraError } from "../errors/SupraError";

export interface KeyPair {
  publicKey: string;
  privateKey: string;
}

export function generateEphemeralKeyPair(): KeyPair {
  // TODO: replace with audited implementation.
  throw new SupraError(
    "CRYPTO_ERROR",
    "generateEphemeralKeyPair is not implemented yet"
  );
}

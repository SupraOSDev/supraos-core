export type SupraErrorCode =
  | "CRYPTO_ERROR"
  | "AUTH_ERROR"
  | "CONFIG_ERROR"
  | "INTERNAL_ERROR";

export class SupraError extends Error {
  readonly code: SupraErrorCode;
  readonly cause?: unknown;

  constructor(code: SupraErrorCode, message: string, cause?: unknown) {
    super(message);
    this.name = "SupraError";
    this.code = code;
    this.cause = cause;
  }
}

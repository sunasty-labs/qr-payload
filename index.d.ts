/**
 * Zero-dependency structured QR payload parser (Wi-Fi, TOTP otpauth://, vCard,
 * mailto, MATMSG, SMS, tel, URL security analyzer) and WebCrypto RFC 6238 TOTP generator.
 *
 * @module
 */

/** Accepted MIME types for local QR code image scanning (`SCAN_ACCEPTED_MIME`). */
export declare const SCAN_ACCEPTED_MIME: string[];
/** Maximum image byte size accepted for local QR decoding (`SCAN_MAX_BYTES`). */
export declare const SCAN_MAX_BYTES: number;

/** Security inspection summary for HTTP/HTTPS and host-based URLs. */
export interface UrlSecurityAnalysis {
  valid: boolean;
  href: string;
  protocol: string;
  domain: string;
  pathAndQuery: string;
  isInsecureHttp: boolean;
  isRawIp: boolean;
  hasSecurityWarning: boolean;
}

/** Parsed `WIFI:` network QR code payload. */
export interface WifiPayload {
  kind: 'wifi';
  ssid: string;
  encryption: string;
  password: string;
  hidden: boolean;
}

/** Parsed `BEGIN:VCARD` contact card QR payload. */
export interface VcardPayload {
  kind: 'vcard';
  fullName: string;
  phone: string;
  email: string;
  org: string;
  rawVcard: string;
}

/** Parsed `mailto:` or `MATMSG:` email QR payload. */
export interface EmailPayload {
  kind: 'email';
  to: string;
  subject: string;
  body: string;
  mailtoHref: string;
}

/** Parsed `smsto:` or `sms:` message QR payload. */
export interface SmsPayload {
  kind: 'sms';
  number: string;
  message: string;
  smsHref: string;
}

/** Parsed `tel:` phone call QR payload. */
export interface PhonePayload {
  kind: 'phone';
  number: string;
  telHref: string;
}

/** Parsed `otpauth://` TOTP/HOTP 2FA provisioning payload. */
export interface TotpPayload {
  kind: 'totp';
  label: string;
  account: string;
  issuer: string;
  secret: string;
  digits: number;
  period: number;
}

/** Parsed HTTP/HTTPS URL payload enriched with {@link UrlSecurityAnalysis}. */
export interface UrlPayload extends UrlSecurityAnalysis {
  kind: 'url';
  text: string;
}

/** Fallback plain-text QR payload when no structured URI schema matches. */
export interface TextPayload {
  kind: 'text';
  text: string;
}

/** Discriminated union of all structured QR payload variants returned by {@link parseQrPayload}. */
export type ParsedQrPayload =
  | WifiPayload
  | VcardPayload
  | EmailPayload
  | SmsPayload
  | PhonePayload
  | TotpPayload
  | UrlPayload
  | TextPayload;

/** Generated RFC 6238 TOTP token and validity counter window returned by {@link generateTotpCode}. */
export interface TotpResult {
  code: string;
  remainingSeconds: number;
  period: number;
  counter: number;
}

/** Scan history record serialized by {@link serializeScanHistoryToCsv} and {@link serializeScanHistoryToJson}. */
export interface ScanRecord {
  timestamp?: string;
  source?: string;
  type?: string;
  isUrl?: boolean;
  data: string;
  [key: string]: unknown;
}

/** Returns true when `mime` is an accepted local image MIME type for QR scanning. */
export declare function isAcceptedScanMime(mime: string): boolean;
/** Returns true when raw decoded text appears to be an HTTP/HTTPS URL. */
export declare function looksLikeUrl(data: string): boolean;
/** Inspects a URL string for insecure `http:` protocol or raw IPv4/IPv6 hostnames. */
export declare function analyzeUrlSecurity(rawUrl: string): UrlSecurityAnalysis;
/** Parses a raw decoded QR string into a strongly typed {@link ParsedQrPayload} discriminated union. */
export declare function parseQrPayload(data: string): ParsedQrPayload;
/** Decodes an RFC 4648 Base32 secret string into raw key bytes. */
export declare function decodeBase32(base32: string): Uint8Array;
/** Generates an RFC 6238 HMAC-SHA1 TOTP code asynchronously using Web Crypto `SubtleCrypto`. */
export declare function generateTotpCode(
  secretBase32: string,
  timestampMs?: number,
  period?: number,
  digits?: number
): Promise<TotpResult>;
/** Applies a luminance threshold (with optional inversion) to an RGBA pixel buffer. */
export declare function applyHighContrastThreshold(
  data: Uint8ClampedArray,
  threshold?: number,
  invert?: boolean
): Uint8ClampedArray;
/** Normalizes and binarizes low-contrast RGBA image data prior to QR decoding. */
export declare function normalizeAndBinarizeLowContrast(
  data: Uint8ClampedArray
): Uint8ClampedArray;
/** Exports scan history records as RFC 4180 CSV with spreadsheet formula-injection neutralization. */
export declare function serializeScanHistoryToCsv(results: ScanRecord[]): string;
/** Exports scan history records as pretty-printed JSON. */
export declare function serializeScanHistoryToJson(results: Array<Record<string, unknown>>): string;
/** Truncates long QR payload text safely for UI display up to `maxLen`. */
export declare function truncateForDisplay(data: string, maxLen?: number): string;

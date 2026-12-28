import { createHash, timingSafeEqual } from "node:crypto";

const digest = (text: string) => createHash("sha256").update(text).digest();

// No rate limit here, so a short secret could be guessed; treat it as unset.
const MIN_SECRET_LENGTH = 32;

/**
 * True only for `Bearer <secret>` with a configured secret of at least 32 characters.
 * Hashing first gives equal-length buffers, so the comparison takes the same time for any guess.
 */
export function isAuthorized(header: string | null, secret: string | undefined): boolean {
  if (!secret || secret.length < MIN_SECRET_LENGTH || !header?.startsWith("Bearer ")) return false;
  return timingSafeEqual(digest(header.slice("Bearer ".length)), digest(secret));
}

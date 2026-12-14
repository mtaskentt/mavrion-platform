import { createHmac, timingSafeEqual } from 'node:crypto'

/** Produce a keyed digest for opaque session and CSRF tokens. */
export function hashToken(value: string, secret: string): string {
  return createHmac('sha256', secret).update(value).digest('hex')
}

/** Compare secret-derived values without leaking a content-dependent timing signal. */
export function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  return left.length === right.length && timingSafeEqual(left, right)
}

/** Allow only the configured origin; missing Origin is permitted only for safe reads. */
export function isOriginAllowed(
  origin: string | undefined,
  expectedOrigin: string,
  allowMissing = false,
): boolean {
  if (origin === undefined) return allowMissing
  return origin === expectedOrigin
}

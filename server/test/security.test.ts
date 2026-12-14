import test from 'node:test'
import assert from 'node:assert/strict'
import { hashToken, safeEqual, isOriginAllowed } from '../src/security.js'

test('session token hashes are deterministic and keyed', () => {
  const first = hashToken('opaque-session-token', 'a-secret-that-is-at-least-32-bytes')
  const same = hashToken('opaque-session-token', 'a-secret-that-is-at-least-32-bytes')
  const otherSecret = hashToken('opaque-session-token', 'a-different-secret-that-is-long-enough')
  assert.equal(first, same)
  assert.notEqual(first, otherSecret)
  assert.match(first, /^[a-f0-9]{64}$/)
})

test('safeEqual accepts identical values and rejects different values or lengths', () => {
  assert.equal(safeEqual('same-token', 'same-token'), true)
  assert.equal(safeEqual('same-token', 'other-token'), false)
  assert.equal(safeEqual('short', 'longer'), false)
})

test('origin validation requires an exact match', () => {
  assert.equal(isOriginAllowed('https://mavrion.example', 'https://mavrion.example'), true)
  assert.equal(isOriginAllowed('https://evil.example', 'https://mavrion.example'), false)
  assert.equal(isOriginAllowed('https://mavrion.example.evil', 'https://mavrion.example'), false)
})

test('missing Origin is rejected by default and may be allowed for safe reads', () => {
  assert.equal(isOriginAllowed(undefined, 'https://mavrion.example'), false)
  assert.equal(isOriginAllowed(undefined, 'https://mavrion.example', true), true)
})

import { describe, expect, it } from 'vitest'
import { CONTACT_WINDOW_MS, contactLimitReached } from '@/lib/contact-policy'

describe('Contact form abuse protection', () => {
  it('permits fewer than five submissions per address and blocks the sixth within one hour', () => {
    expect(CONTACT_WINDOW_MS).toBe(3_600_000)
    expect(contactLimitReached(4)).toBe(false)
    expect(contactLimitReached(5)).toBe(true)
  })
})
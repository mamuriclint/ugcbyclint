import { beforeEach, describe, expect, it, vi } from 'vitest'

const { send } = vi.hoisted(() => ({ send: vi.fn() }))
vi.mock('@lovable.dev/email-js', () => ({
  sendLovableEmail: send,
  EmailAPIError: class extends Error { code = '' },
}))

import { sendTemplateEmail } from '@/lib/email-templates/send-email'

describe('Portfolio contact email', () => {
  beforeEach(() => {
    vi.stubEnv('LOVABLE_API_KEY', 'test-only-key')
    send.mockReset()
    send.mockResolvedValue(undefined)
  })

  it('sends contact notifications only to Clint from his configured domain', async () => {
    await sendTemplateEmail('contact-message', 'visitor@example.com', {
      templateData: { name: 'A Brand', email: 'brand@example.com', message: 'Campaign enquiry' },
      replyTo: 'brand@example.com',
      idempotencyKey: 'contact-message-submission-123',
    })
    expect(send).toHaveBeenCalledWith(expect.objectContaining({
      to: 'clintmamuri.ugc@gmail.com',
      sender_domain: 'notify.ugclint.com',
      reply_to: 'brand@example.com',
      idempotency_key: 'contact-message-submission-123',
    }), expect.any(Object))
  })
})
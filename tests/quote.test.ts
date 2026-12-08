import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const { sendMock } = vi.hoisted(() => ({ sendMock: vi.fn() }))

vi.mock('resend', () => ({
  Resend: class MockResend {
    emails = { send: sendMock }

    constructor(_apiKey: string) {}
  },
}))

import { POST as quoteHandler } from '../api/quote'

const envKeys = ['RESEND_API_KEY', 'RESEND_FROM_EMAIL', 'QUOTE_TO_EMAIL'] as const
const env = (globalThis as typeof globalThis & {
  process: { env: Record<string, string | undefined> }
}).process.env
const originalEnv = Object.fromEntries(envKeys.map(key => [key, env[key]]))

const validQuote = {
  name: 'Jordan Homeowner',
  phone: '(718) 555-0100',
  location: 'Flushing, 11354',
  project: 'Kitchen Remodeling',
  details: 'Replace cabinets and countertops.',
}

function postQuote(body: unknown) {
  return quoteHandler(new Request('http://localhost/api/quote', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }))
}

describe('POST /api/quote', () => {
  beforeEach(() => {
    env.RESEND_API_KEY = 'test_api_key'
    env.RESEND_FROM_EMAIL = 'Hard Knock Duroc <quotes@example.com>'
    env.QUOTE_TO_EMAIL = 'quotes@example.com'
    sendMock.mockReset()
  })

  afterEach(() => {
    for (const key of envKeys) {
      const value = originalEnv[key]
      if (value === undefined) delete env[key]
      else env[key] = value
    }
  })

  it('sends a valid quote request using the configured recipient', async () => {
    sendMock.mockResolvedValue({ data: { id: 'email_test_123' }, error: null })

    const response = await postQuote(validQuote)

    expect(response.status).toBe(200)
    expect(await response.json()).toMatchObject({ ok: true, id: 'email_test_123' })
    expect(sendMock).toHaveBeenCalledWith(expect.objectContaining({
      to: 'quotes@example.com',
      subject: 'Estimate request: Kitchen Remodeling',
      text: expect.stringContaining('Jordan Homeowner'),
    }))
  })

  it('rejects invalid quote details without calling the email provider', async () => {
    const response = await postQuote({ ...validQuote, project: 'Unknown project' })

    expect(response.status).toBe(400)
    expect(sendMock).not.toHaveBeenCalled()
  })

  it('reports provider failures instead of returning a success response', async () => {
    sendMock.mockResolvedValue({ data: null, error: new Error('Provider unavailable') })

    const response = await postQuote(validQuote)

    expect(response.status).toBe(502)
    expect(await response.json()).toHaveProperty('error')
  })

  it('returns a configuration error when required email settings are missing', async () => {
    delete env.RESEND_API_KEY

    const response = await postQuote(validQuote)

    expect(response.status).toBe(503)
    expect(sendMock).not.toHaveBeenCalled()
  })
})

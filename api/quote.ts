import { Resend } from 'resend'

const projectTypes = new Set([
  'Kitchen Remodeling',
  'Bathroom Renovations',
  'Full Home Remodel',
  'Basement Remodel',
  'Flooring, Drywall & Painting',
  'Commercial Renovation',
])

type QuoteRequest = {
  name: string
  phone: string
  location: string
  project: string
  details: string
}

function parseQuoteRequest(value: unknown): QuoteRequest | null {
  if (typeof value !== 'object' || value === null) return null

  const body = value as Record<string, unknown>
  const fields = ['name', 'phone', 'location', 'project', 'details'] as const
  if (fields.some(field => typeof body[field] !== 'string')) return null

  const quote = {
    name: (body.name as string).trim(),
    phone: (body.phone as string).trim(),
    location: (body.location as string).trim(),
    project: (body.project as string).trim(),
    details: (body.details as string).trim(),
  }

  if (
    quote.name.length < 1 || quote.name.length > 100 ||
    quote.phone.length < 7 || quote.phone.length > 30 ||
    quote.location.length < 2 || quote.location.length > 120 ||
    !projectTypes.has(quote.project) ||
    quote.details.length > 2000
  ) return null

  return quote
}

export async function POST(request: Request): Promise<Response> {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 })
  }

  const quote = parseQuoteRequest(body)
  if (!quote) {
    return Response.json({ error: 'Please check the quote details and try again.' }, { status: 400 })
  }

  const { RESEND_API_KEY, RESEND_FROM_EMAIL, QUOTE_TO_EMAIL } = process.env
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !QUOTE_TO_EMAIL) {
    console.error('Quote email service is missing required environment configuration.')
    return Response.json({ error: 'Quote requests are temporarily unavailable.' }, { status: 503 })
  }

  const resend = new Resend(RESEND_API_KEY)
  const text = [
    'New home renovation estimate request',
    '',
    `Name: ${quote.name}`,
    `Phone: ${quote.phone}`,
    `Neighborhood / ZIP: ${quote.location}`,
    `Project type: ${quote.project}`,
    '',
    'Project details:',
    quote.details || '(No additional details provided)',
  ].join('\n')

  try {
    const { data, error } = await resend.emails.send({
      from: RESEND_FROM_EMAIL,
      to: QUOTE_TO_EMAIL,
      subject: `Estimate request: ${quote.project}`,
      text,
    })

    if (error) {
      console.error('Resend rejected a quote email request:', error)
      return Response.json({ error: 'Unable to send your request right now. Please try again.' }, { status: 502 })
    }

    return Response.json({ ok: true, id: data?.id })
  } catch (error) {
    console.error('Failed to send a quote email request:', error)
    return Response.json({ error: 'Unable to send your request right now. Please try again.' }, { status: 502 })
  }
}

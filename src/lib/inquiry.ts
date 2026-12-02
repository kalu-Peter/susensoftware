import type { Product } from '../data/products'

/**
 * Sends an inquiry e-mail to the admin via Web3Forms (https://web3forms.com).
 * Get a free access key for the admin e-mail address and put it in `.env.local`:
 *   VITE_WEB3FORMS_KEY=your-access-key
 */
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined

export interface Inquiry {
  name: string
  email: string
  company?: string
  phone?: string
  topic: string
  quantity?: string
  message: string
  product?: Product
  /** Language the visitor was using on the site. */
  language?: string
}

export const inquiryConfigured = Boolean(ACCESS_KEY)

export async function sendInquiry(data: Inquiry): Promise<void> {
  if (!ACCESS_KEY) {
    throw new Error('E-mail sending is not configured yet (missing VITE_WEB3FORMS_KEY).')
  }

  const p = data.product
  const payload = {
    access_key: ACCESS_KEY,
    subject: p ? `New inquiry: ${p.name} (${data.quantity || 1}×)` : `New inquiry: ${data.topic}`,
    from_name: 'Susen Software website',
    replyto: data.email,
    Name: data.name,
    Email: data.email,
    Company: data.company || 'n/a',
    Phone: data.phone || 'n/a',
    Topic: data.topic,
    ...(data.language && { Language: data.language }),
    ...(p && {
      Product: `${p.name} (${p.edition})`,
      'License type': p.license,
      Quantity: data.quantity || '1',
      'Product description': p.description,
      'Product features': p.features.join(', '),
    }),
    Message: data.message,
  }

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  })
  const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string }
  if (!res.ok || !json.success) {
    throw new Error(json.message || 'Your message could not be sent. Please try again.')
  }
}

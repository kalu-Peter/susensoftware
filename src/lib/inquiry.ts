import type { Product } from '../data/products'

/**
 * Sends an inquiry to the configured recipients over SMTP via a server endpoint.
 * /api/contact is extension-less so it works on both hosts: Apache rewrites it to
 * public/api/contact.php (see public/.htaccess); Vercel runs the Node function api/contact.js.
 * The SMTP password stays on the server, never in the browser.
 */
const ENDPOINT = '/api/contact'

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
  /** Honeypot field: must stay empty. */
  website?: string
}

export async function sendInquiry(data: Inquiry): Promise<void> {
  const p = data.product
  const payload = {
    name: data.name,
    email: data.email,
    company: data.company ?? '',
    phone: data.phone ?? '',
    topic: data.topic,
    language: data.language ?? '',
    message: data.message,
    website: data.website ?? '',
    ...(p && {
      product: `${p.name} (${p.edition})`,
      license: p.license,
      quantity: data.quantity || '1',
      productDescription: p.description,
      productFeatures: p.features.join(', '),
    }),
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  })
  const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string }
  if (!res.ok || !json.success) {
    throw new Error(json.message || 'Your message could not be sent. Please try again.')
  }
}

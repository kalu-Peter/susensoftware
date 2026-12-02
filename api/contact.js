// Vercel serverless version of public/api/contact.php (Vercel does not run PHP).
// The frontend calls /api/contact: on Vercel that is this function, on Apache .htaccess maps it to contact.php.
//
// Settings come from Vercel environment variables (Project → Settings → Environment Variables):
//   SMTP_HOST, SMTP_PORT, SMTP_ENCRYPTION (ssl | tls), SMTP_USERNAME, SMTP_PASSWORD,
//   SMTP_FROM (defaults to SMTP_USERNAME), MAIL_TO (comma-separated recipients)
import nodemailer from 'nodemailer'

const clean = (v, max = 200) =>
  typeof v === 'string' || typeof v === 'number'
    ? // oxlint-disable-next-line no-control-regex -- strips CR/LF and other control characters on purpose
      String(v).replace(/[\x00-\x1F\x7F]+/g, ' ').trim().slice(0, max)
    : ''

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  const reply = (status, success, message) => res.status(status).json({ success, message })

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return reply(405, false, 'Method not allowed.')
  }

  const env = process.env
  const to = (env.MAIL_TO || '').split(',').map((s) => s.trim()).filter(Boolean)
  if (!env.SMTP_HOST || !env.SMTP_USERNAME || !env.SMTP_PASSWORD || to.length === 0) {
    console.error('contact: SMTP_* or MAIL_TO environment variables are missing')
    return reply(500, false, 'E-mail sending is not configured on the server.')
  }

  let d = req.body
  if (typeof d === 'string') {
    try {
      d = JSON.parse(d)
    } catch {
      d = null
    }
  }
  if (!d || typeof d !== 'object') return reply(400, false, 'Invalid request.')

  // Honeypot: real visitors never fill the hidden "website" field.
  if (clean(d.website)) return reply(200, true, 'Sent.')

  const name = clean(d.name)
  const email = clean(d.email)
  const company = clean(d.company)
  const phone = clean(d.phone, 60)
  const topic = clean(d.topic)
  const language = clean(d.language, 40)
  const quantity = clean(d.quantity, 12)
  const product = clean(d.product)
  const message = typeof d.message === 'string' ? d.message.replace(/\r\n?/g, '\n').trim().slice(0, 10000) : ''

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply(422, false, 'Please fill in your name, a valid e-mail address and a message.')
  }

  const lines = {
    Name: name,
    'E-mail': email,
    Company: company || 'n/a',
    Phone: phone || 'n/a',
    Topic: topic,
    Language: language,
    ...(product && {
      Product: product,
      'License type': clean(d.license),
      Quantity: quantity || '1',
      'Product description': clean(d.productDescription, 1000),
      'Product features': clean(d.productFeatures, 1000),
    }),
  }
  const body =
    Object.entries(lines)
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n') + `\n\nMessage:\n${message}\n\n--\nSent from the contact form on ${req.headers.host}\n`

  const subject = product
    ? `New inquiry: ${product} (${quantity || '1'}×)`
    : `New inquiry: ${topic || 'Contact form'}`

  const ssl = (env.SMTP_ENCRYPTION || 'ssl').toLowerCase() === 'ssl'
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: Number(env.SMTP_PORT) || (ssl ? 465 : 587),
    secure: ssl,
    requireTLS: !ssl,
    auth: { user: env.SMTP_USERNAME, pass: env.SMTP_PASSWORD },
  })

  try {
    await transport.sendMail({
      from: { name: 'Susen Software website', address: env.SMTP_FROM || env.SMTP_USERNAME },
      to,
      replyTo: { name, address: email },
      subject,
      text: body,
    })
  } catch (err) {
    console.error('contact:', err)
    return reply(502, false, 'Your message could not be sent. Please try again.')
  }
  return reply(200, true, 'Sent.')
}

import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Send,
  X,
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { getProduct as getRawProduct, licenseLabel, useCatalog } from '../data/products'
import { inquiryConfigured, sendInquiry } from '../lib/inquiry'
import { useCopy } from '../i18n/lang'

// We only serve organisations with more than 200 licenses; bulk-only products may require more.
const MIN_LICENSES = 200
const minQty = (productMin?: number) => Math.max(MIN_LICENSES, productMin ?? 0)

const topicIds =['software', 'quote', 'advice', 'support', 'other'] as const

const copy = {
  en: {
    eyebrow: 'Contact',
    title1: 'Let’s find the ',
    title2: 'right license',
    title3: ' together.',
    text: 'We work with companies and public-sector organisations that need more than 200 licenses. Tell us what you need – a licensing specialist will reply with a personal offer within one business day.',
    topics: ['Request software', 'Volume quote', 'License advice', 'Activation help', 'Something else'],
    reach: 'Reach us directly',
    email: 'E-mail',
    phone: 'Phone',
    chat: 'Chat with us',
    office: 'Office',
    address: 'Your street 1, City',
    hours: 'Business hours',
    hoursDays: 'Mon – Fri · 08:00 – 18:00',
    hoursReply: 'Replies within one business day',
    sentTitle: 'Thank you – your inquiry was sent!',
    sentText: 'We will reply with an offer within one business day.',
    backShop: 'Back to the shop',
    another: 'Send another inquiry',
    help: 'What can we help with?',
    software: 'Software',
    choose: '— Choose a product —',
    remove: 'Remove product',
    qty: 'Number of licenses (min. 200)',
    name: 'Full name *',
    company: 'Company / organisation *',
    emailField: 'E-mail *',
    phoneField: 'Phone',
    message: 'Message *',
    msgProduct: (name: string) => `Hello, I am interested in ${name}. Please send me an offer.`,
    msgGeneric: 'Tell us what you need – products, number of users, current setup…',
    consent: 'I agree that my data is used to answer my request.',
    sending: 'Sending…',
    send: 'Send inquiry',
    errNotConfigured: 'E-mail sending is not configured yet (missing VITE_WEB3FORMS_KEY).',
    errFailed: 'Your message could not be sent. Please try again.',
  },
  de: {
    eyebrow: 'Kontakt',
    title1: 'Gemeinsam finden wir die ',
    title2: 'passende Lizenz',
    title3: '.',
    text: 'Wir arbeiten mit Unternehmen und öffentlichen Einrichtungen, die mehr als 200 Lizenzen benötigen. Sagen Sie uns, was Sie brauchen – ein Lizenzspezialist antwortet innerhalb eines Werktags mit einem persönlichen Angebot.',
    topics: ['Software anfragen', 'Mengenangebot', 'Lizenzberatung', 'Hilfe bei Aktivierung', 'Etwas anderes'],
    reach: 'Direkter Kontakt',
    email: 'E-Mail',
    phone: 'Telefon',
    chat: 'Chatten Sie mit uns',
    office: 'Büro',
    address: 'Ihre Straße 1, Stadt',
    hours: 'Geschäftszeiten',
    hoursDays: 'Mo – Fr · 08:00 – 18:00 Uhr',
    hoursReply: 'Antwort innerhalb eines Werktags',
    sentTitle: 'Vielen Dank – Ihre Anfrage wurde gesendet!',
    sentText: 'Wir melden uns innerhalb eines Werktags mit einem Angebot.',
    backShop: 'Zurück zum Shop',
    another: 'Weitere Anfrage senden',
    help: 'Wobei können wir helfen?',
    software: 'Software',
    choose: '— Produkt auswählen —',
    remove: 'Produkt entfernen',
    qty: 'Anzahl der Lizenzen (mind. 200)',
    name: 'Vollständiger Name *',
    company: 'Firma / Organisation *',
    emailField: 'E-Mail *',
    phoneField: 'Telefon',
    message: 'Nachricht *',
    msgProduct: (name: string) => `Hallo, ich interessiere mich für ${name}. Bitte senden Sie mir ein Angebot.`,
    msgGeneric: 'Sagen Sie uns, was Sie brauchen – Produkte, Anzahl der Benutzer, aktuelle Umgebung…',
    consent: 'Ich bin damit einverstanden, dass meine Daten zur Beantwortung meiner Anfrage verwendet werden.',
    sending: 'Wird gesendet…',
    send: 'Anfrage senden',
    errNotConfigured: 'Der E-Mail-Versand ist noch nicht eingerichtet (VITE_WEB3FORMS_KEY fehlt).',
    errFailed: 'Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut.',
  },
}

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const c = useCopy(copy)
  const { lang, categories, products, getProduct } = useCatalog()
  const [params, setParams] = useSearchParams()
  const productId = params.get('product')
  const product = getProduct(productId)
  const [topic, setTopic] = useState(product ? 'software' : (params.get('topic') ?? 'advice'))
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  const selectProduct = (id: string) => {
    const next = new URLSearchParams(params)
    if (id) {
      next.set('product', id)
      setTopic('software')
    } else next.delete('product')
    setParams(next, { replace: true })
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    setStatus('sending')
    setError('')
    const topicIndex = topicIds.indexOf(topic as (typeof topicIds)[number])
    try {
      await sendInquiry({
        name: String(f.get('name')),
        email: String(f.get('email')),
        company: String(f.get('company') ?? ''),
        phone: String(f.get('phone') ?? ''),
        quantity: String(f.get('quantity') ?? ''),
        message: String(f.get('message')),
        // The admin e-mail is always written in English.
        topic: copy.en.topics[topicIndex] ?? topic,
        product: getRawProduct(productId),
        language: lang === 'de' ? 'German' : 'English',
      })
      form.reset()
      setStatus('sent')
    } catch (err) {
      if (!inquiryConfigured) setError(c.errNotConfigured)
      else if (lang === 'en' && err instanceof Error && err.message) setError(err.message)
      else setError(c.errFailed)
      setStatus('error')
    }
  }

  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        title={
          <>
            {c.title1}
            <span className="hl">{c.title2}</span>
            {c.title3}
          </>
        }
        text={c.text}
      />

      <section className="section">
        <div className="container contact">
          <aside className="contact__info">
            <h3>{c.reach}</h3>
            <a href="mailto:info@susensoftware.de" className="channel">
              <span>
                <Mail size={20} />
              </span>
              <div>
                <small>{c.email}</small>
                <strong>info@susensoftware.de</strong>
              </div>
            </a>
            <a href="tel:+4915759532345" className="channel">
              <span>
                <Phone size={20} />
              </span>
              <div>
                <small>{c.phone}</small>
                <strong>+49 157 595 323 45</strong>
              </div>
            </a>
            <a href="#" className="channel">
              <span>
                <MessageCircle size={20} />
              </span>
              <div>
                <small>WhatsApp</small>
                <strong>{c.chat}</strong>
              </div>
            </a>
            <div className="channel">
              <span>
                <MapPin size={20} />
              </span>
              <div>
                <small>{c.office}</small>
                <strong>{c.address}</strong>
              </div>
            </div>
            <div className="hours">
              <Clock size={18} />
              <div>
                <strong>{c.hours}</strong>
                <span>{c.hoursDays}</span>
                <span>{c.hoursReply}</span>
              </div>
            </div>
          </aside>

          <div className="contact__form">
            {status === 'sent' ? (
              <div className="sent">
                <CheckCircle2 size={56} />
                <h3>{c.sentTitle}</h3>
                <p>{c.sentText}</p>
                <div className="sent__actions">
                  <Link to="/shop" className="btn btn--primary">
                    {c.backShop}
                  </Link>
                  <button className="btn btn--outline" onClick={() => setStatus('idle')}>
                    {c.another}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit}>
                <fieldset className="topics">
                  <legend>{c.help}</legend>
                  {topicIds.map((id, i) => (
                    <button
                      type="button"
                      key={id}
                      className={`chip ${topic === id ? 'chip--on' : ''}`}
                      onClick={() => setTopic(id)}
                    >
                      {c.topics[i]}
                    </button>
                  ))}
                </fieldset>

                {(topic === 'software' || topic === 'quote' || product) && (
                  <div className="inquiry">
                    <label className="field">
                      <span>{c.software}</span>
                      <select value={product?.id ?? ''} onChange={(e) => selectProduct(e.target.value)}>
                        <option value="">{c.choose}</option>
                        {categories.map((k) => (
                          <optgroup key={k.id} label={k.label}>
                            {products
                              .filter((p) => p.category === k.id)
                              .map((p) => (
                                <option key={p.id} value={p.id}>
                                  {p.name} ({p.edition})
                                </option>
                              ))}
                          </optgroup>
                        ))}
                      </select>
                    </label>

                    {product && (
                      <div className="inquiry__card" key={product.id}>
                        <span className="inquiry__icon">
                          <Package size={22} />
                        </span>
                        <div>
                          <div className="ticket__tags">
                            <span className="tag tag--blue">{licenseLabel(product.license, lang)}</span>
                            <span className="tag tag--teal">{product.edition}</span>
                          </div>
                          <h4>{product.name}</h4>
                          <p>{product.description}</p>
                          <ul>
                            {product.features.map((f) => (
                              <li key={f}>
                                <Check size={14} /> {f}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <button
                          type="button"
                          className="icon-btn inquiry__remove"
                          onClick={() => selectProduct('')}
                          aria-label={c.remove}
                        >
                          <X size={18} />
                        </button>
                      </div>
                    )}

                    {product && (
                      <label className="field field--qty">
                        <span>{c.qty}</span>
                        <input
                          key={product.id}
                          required
                          type="number"
                          name="quantity"
                          min={minQty(product.minQuantity)}
                          defaultValue={minQty(product.minQuantity)}
                        />
                      </label>
                    )}
                  </div>
                )}

                <div className="field-row">
                  <label className="field">
                    <span>{c.name}</span>
                    <input required name="name" autoComplete="name" />
                  </label>
                  <label className="field">
                    <span>{c.company}</span>
                    <input required name="company" autoComplete="organization" />
                  </label>
                </div>
                <div className="field-row">
                  <label className="field">
                    <span>{c.emailField}</span>
                    <input required type="email" name="email" autoComplete="email" />
                  </label>
                  <label className="field">
                    <span>{c.phoneField}</span>
                    <input type="tel" name="phone" autoComplete="tel" />
                  </label>
                </div>
                <label className="field">
                  <span>{c.message}</span>
                  <textarea
                    required
                    name="message"
                    rows={5}
                    placeholder={product ? c.msgProduct(product.name) : c.msgGeneric}
                  />
                </label>
                <label className="check">
                  <input type="checkbox" required /> {c.consent}
                </label>

                {status === 'error' && (
                  <p className="form-error" role="alert">
                    <AlertCircle size={18} /> {error}
                  </p>
                )}

                <button className="btn btn--orange btn--lg" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? (
                    <>
                      {c.sending} <Loader2 size={18} className="spin" />
                    </>
                  ) : (
                    <>
                      {c.send} <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

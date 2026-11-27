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
import { categories, getProduct, products } from '../data/products'
import { sendInquiry } from '../lib/inquiry'

const topics = [
  { id: 'software', label: 'Request software' },
  { id: 'quote', label: 'Volume quote' },
  { id: 'advice', label: 'License advice' },
  { id: 'support', label: 'Activation help' },
  { id: 'other', label: 'Something else' },
]

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [params, setParams] = useSearchParams()
  const product = getProduct(params.get('product'))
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
    try {
      await sendInquiry({
        name: String(f.get('name')),
        email: String(f.get('email')),
        company: String(f.get('company') ?? ''),
        phone: String(f.get('phone') ?? ''),
        quantity: String(f.get('quantity') ?? ''),
        message: String(f.get('message')),
        topic: topics.find((t) => t.id === topic)?.label ?? topic,
        product,
      })
      form.reset()
      setStatus('sent')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setStatus('error')
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let’s find the <span className="hl">right license</span> together.
          </>
        }
        text="Tell us which software you need. A licensing specialist will reply with a personal offer within one business day."
      />

      <section className="section">
        <div className="container contact">
          <aside className="contact__info">
            <h3>Reach us directly</h3>
            <a href="mailto:info@susensoftware.com" className="channel">
              <span>
                <Mail size={20} />
              </span>
              <div>
                <small>E-mail</small>
                <strong>info@susensoftware.com</strong>
              </div>
            </a>
            <a href="tel:+000000000" className="channel">
              <span>
                <Phone size={20} />
              </span>
              <div>
                <small>Phone</small>
                <strong>+00 000 000 000</strong>
              </div>
            </a>
            <a href="#" className="channel">
              <span>
                <MessageCircle size={20} />
              </span>
              <div>
                <small>WhatsApp</small>
                <strong>Chat with us</strong>
              </div>
            </a>
            <div className="channel">
              <span>
                <MapPin size={20} />
              </span>
              <div>
                <small>Office</small>
                <strong>Your street 1, City</strong>
              </div>
            </div>
            <div className="hours">
              <Clock size={18} />
              <div>
                <strong>Business hours</strong>
                <span>Mon – Fri · 08:00 – 18:00</span>
                <span>Replies within one business day</span>
              </div>
            </div>
          </aside>

          <div className="contact__form">
            {status === 'sent' ? (
              <div className="sent">
                <CheckCircle2 size={56} />
                <h3>Thank you – your inquiry was sent!</h3>
                <p>We will reply with an offer within one business day.</p>
                <div className="sent__actions">
                  <Link to="/shop" className="btn btn--primary">
                    Back to the shop
                  </Link>
                  <button className="btn btn--outline" onClick={() => setStatus('idle')}>
                    Send another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit}>
                <fieldset className="topics">
                  <legend>What can we help with?</legend>
                  {topics.map((t) => (
                    <button
                      type="button"
                      key={t.id}
                      className={`chip ${topic === t.id ? 'chip--on' : ''}`}
                      onClick={() => setTopic(t.id)}
                    >
                      {t.label}
                    </button>
                  ))}
                </fieldset>

                {(topic === 'software' || topic === 'quote' || product) && (
                  <div className="inquiry">
                    <label className="field">
                      <span>Software</span>
                      <select value={product?.id ?? ''} onChange={(e) => selectProduct(e.target.value)}>
                        <option value="">— Choose a product —</option>
                        {categories.map((c) => (
                          <optgroup key={c.id} label={c.label}>
                            {products
                              .filter((p) => p.category === c.id)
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
                            <span className="tag tag--blue">{product.license}</span>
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
                          aria-label="Remove product"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    )}

                    {product && (
                      <label className="field field--qty">
                        <span>Number of licenses</span>
                        <input type="number" name="quantity" min={1} defaultValue={1} />
                      </label>
                    )}
                  </div>
                )}

                <div className="field-row">
                  <label className="field">
                    <span>Full name *</span>
                    <input required name="name" autoComplete="name" />
                  </label>
                  <label className="field">
                    <span>Company</span>
                    <input name="company" autoComplete="organization" />
                  </label>
                </div>
                <div className="field-row">
                  <label className="field">
                    <span>E-mail *</span>
                    <input required type="email" name="email" autoComplete="email" />
                  </label>
                  <label className="field">
                    <span>Phone</span>
                    <input type="tel" name="phone" autoComplete="tel" />
                  </label>
                </div>
                <label className="field">
                  <span>Message *</span>
                  <textarea
                    required
                    name="message"
                    rows={5}
                    placeholder={
                      product
                        ? `Hello, I am interested in ${product.name}. Please send me an offer.`
                        : 'Tell us what you need – products, number of users, current setup…'
                    }
                  />
                </label>
                <label className="check">
                  <input type="checkbox" required /> I agree that my data is used to answer my request.
                </label>

                {status === 'error' && (
                  <p className="form-error" role="alert">
                    <AlertCircle size={18} /> {error}
                  </p>
                )}

                <button className="btn btn--orange btn--lg" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? (
                    <>
                      Sending… <Loader2 size={18} className="spin" />
                    </>
                  ) : (
                    <>
                      Send inquiry <Send size={18} />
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

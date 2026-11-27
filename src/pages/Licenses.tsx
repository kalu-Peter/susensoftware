import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Box, Building2, Check, ChevronDown, Cpu, Recycle, RotateCcw, Users, X } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

const types = [
  {
    id: 'retail',
    icon: Box,
    name: 'Retail',
    short: 'One license, one user – transferable.',
    text: 'A retail (FPP) license is bought by an individual or business and tied to the buyer, not the device. You can uninstall it from one PC and activate it on another.',
    good: ['Can move to a new PC', 'Ideal for home and small offices', 'Perpetual – pay once'],
    watch: ['Usually the highest price per seat'],
  },
  {
    id: 'oem',
    icon: Cpu,
    name: 'OEM',
    short: 'Tied to the first device it activates on.',
    text: 'OEM licenses are meant to be pre-installed by hardware makers. Once activated they belong to that machine and normally end their life with it.',
    good: ['Lowest price', 'Fine for new hardware'],
    watch: ['Not transferable to another PC', 'Support comes from the hardware maker'],
  },
  {
    id: 'volume',
    icon: Building2,
    name: 'Volume / LTSC',
    short: 'Built for businesses with many seats.',
    text: 'Volume licenses let organisations deploy the same product on many devices with central activation (MAK or KMS). LTSC editions receive security updates for years without feature changes.',
    good: ['Central deployment & activation', 'Long-term stable editions', 'Downgrade rights'],
    watch: ['Activation needs some IT knowledge'],
  },
  {
    id: 'used',
    icon: Recycle,
    name: 'Used / Remarketed',
    short: 'Genuine licenses, resold legally – for less.',
    text: 'When a company no longer needs its perpetual licenses, they can be resold. In the EU, reselling perpetual software licenses is permitted when the original owner stops using them. We document the full chain of ownership for you.',
    good: ['Save up to 60%', 'Full ownership documentation', 'Same product, same rights'],
    watch: ['Availability varies by version'],
  },
  {
    id: 'cal',
    icon: Users,
    name: 'CAL',
    short: 'The right to access a server.',
    text: 'Client Access Licenses (CALs) allow users or devices to connect to a server such as Windows Server, Remote Desktop Services, Exchange or SQL Server. You need them in addition to the server license.',
    good: ['User CAL: one person, any device', 'Device CAL: one device, any user'],
    watch: ['Must match or exceed the server version'],
  },
  {
    id: 'sub',
    icon: RotateCcw,
    name: 'Subscription',
    short: 'Pay monthly or yearly, always up to date.',
    text: 'Cloud subscriptions such as Microsoft 365 are rented, not owned. You get the newest version and cloud services, but access stops when you stop paying.',
    good: ['Always the latest version', 'Cloud services included'],
    watch: ['Ongoing costs', 'No ownership'],
  },
]

const compare = [
  ['', 'Retail', 'OEM', 'Volume', 'Used'],
  ['Perpetual', true, true, true, true],
  ['Transferable to new PC', true, false, true, true],
  ['Multiple seats in one key', false, false, true, true],
  ['Lowest cost per seat', false, true, false, true],
  ['Best for businesses', false, false, true, true],
]

const quiz = [
  { q: 'Who will use the software?', a: ['Just me / my household', 'My company'] },
  { q: 'How many computers?', a: ['1 – 4', '5 or more'] },
  { q: 'What matters most?', a: ['Lowest price', 'Always the newest version'] },
]

function recommend(ans: number[]) {
  if (ans[2] === 1) return { name: 'Subscription', text: 'You want the newest features and cloud services – a subscription fits best.' }
  if (ans[0] === 0 && ans[1] === 0) return { name: 'Retail', text: 'A retail license is simple, transferable and yours forever.' }
  if (ans[1] === 1) return { name: 'Used / Volume', text: 'For several seats, remarketed volume licenses give you the most value.' }
  return { name: 'Used / Remarketed', text: 'You get genuine perpetual licenses at a fraction of the price.' }
}

const faqs = [
  ['Is buying used software legal?', 'Yes. In the EU, perpetual software licenses may be resold once the original owner has stopped using them. We supply documentation that shows the license history.'],
  ['What documents do I receive?', 'You receive an invoice, the license key or keys, download links, an activation guide and, for remarketed licenses, a transfer certificate.'],
  ['Can I downgrade to an older version?', 'Volume licenses usually include downgrade rights, so you can run an older version with a newer license. Ask us if you are unsure.'],
  ['How quickly will I get my license?', 'Most orders confirmed during business hours are delivered the same day by e-mail.'],
  ['What if activation fails?', 'Our support team helps you step by step. If a key cannot be activated, we replace it.'],
]

export default function Licenses() {
  const [active, setActive] = useState(types[0].id)
  const [answers, setAnswers] = useState<number[]>([])
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const current = types.find((t) => t.id === active)!
  const done = answers.length === quiz.length
  const result = done ? recommend(answers) : null

  return (
    <>
      <PageHero
        eyebrow="License Guide"
        title={
          <>
            Licensing, <span className="hl">explained simply.</span>
          </>
        }
        text="Retail, OEM, Volume, CAL, used – what do they mean, and which one is right for you? Here is everything you need to buy with confidence."
      />

      {/* TYPE EXPLORER */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">License types</span>
            <h2>Six kinds of licenses. Pick one to learn more.</h2>
          </Reveal>
          <div className="explorer">
            <div className="explorer__tabs" role="tablist">
              {types.map(({ id, name, short, icon: Icon }) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={active === id}
                  className={`explorer__tab ${active === id ? 'is-active' : ''}`}
                  onClick={() => setActive(id)}
                >
                  <Icon size={20} />
                  <span>
                    <strong>{name}</strong>
                    <small>{short}</small>
                  </span>
                </button>
              ))}
            </div>
            <div className="explorer__panel" key={current.id}>
              <current.icon size={40} className="explorer__big-icon" />
              <h3>{current.name}</h3>
              <p>{current.text}</p>
              <div className="explorer__cols">
                <div>
                  <h4>Advantages</h4>
                  <ul>
                    {current.good.map((g) => (
                      <li key={g}>
                        <Check size={16} /> {g}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Keep in mind</h4>
                  <ul className="watch">
                    {current.watch.map((w) => (
                      <li key={w}>
                        <X size={16} /> {w}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="section section--tint">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">At a glance</span>
            <h2>How they compare.</h2>
          </Reveal>
          <Reveal className="table-wrap">
            <table className="compare">
              <thead>
                <tr>
                  {compare[0].map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.slice(1).map((row) => (
                  <tr key={row[0] as string}>
                    {row.map((cell, i) => (
                      <td key={i}>
                        {typeof cell === 'boolean' ? (
                          cell ? (
                            <span className="yes">
                              <Check size={16} />
                            </span>
                          ) : (
                            <span className="no">
                              <X size={16} />
                            </span>
                          )
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* QUIZ */}
      <section className="section">
        <div className="container quiz-wrap">
          <Reveal>
            <span className="eyebrow">License finder</span>
            <h2>Which license fits you? Find out in 3 clicks.</h2>
            <p className="muted">Answer three quick questions and we will point you in the right direction.</p>
          </Reveal>
          <div className="quiz">
            <div className="quiz__progress">
              <span style={{ width: `${(answers.length / quiz.length) * 100}%` }} />
            </div>
            {!done ? (
              <>
                <small>
                  Question {answers.length + 1} of {quiz.length}
                </small>
                <h3>{quiz[answers.length].q}</h3>
                <div className="quiz__answers">
                  {quiz[answers.length].a.map((a, i) => (
                    <button key={a} onClick={() => setAnswers([...answers, i])}>
                      {a} <ArrowRight size={16} />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="quiz__result">
                <small>We recommend</small>
                <h3>{result!.name}</h3>
                <p>{result!.text}</p>
                <div className="hero__ctas">
                  <Link to="/shop" className="btn btn--orange">
                    Browse products
                  </Link>
                  <button className="btn btn--outline" onClick={() => setAnswers([])}>
                    Start over
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--tint">
        <div className="container faq-wrap">
          <Reveal>
            <span className="eyebrow">FAQ</span>
            <h2>Questions we hear a lot.</h2>
            <p className="muted">Can’t find your answer?</p>
            <Link to="/contact" className="link-arrow">
              Ask our team <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="faq">
            {faqs.map(([q, a], i) => (
              <div key={q} className={`faq__item ${openFaq === i ? 'is-open' : ''}`}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>
                  {q} <ChevronDown size={18} />
                </button>
                <div className="faq__body">
                  <p>{a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

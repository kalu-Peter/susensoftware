import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Box, Building2, Check, ChevronDown, Cpu, Recycle, RotateCcw, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { useCopy } from '../i18n/lang'
import openLicense from '../assets/products/microsoft-open-license.jpg'

const typeMeta: { id: string; icon: LucideIcon; logo?: string }[] = [
  { id: 'retail', icon: Box },
  { id: 'oem', icon: Cpu },
  { id: 'volume', icon: Building2, logo: openLicense },
  { id: 'used', icon: Recycle },
  { id: 'sub', icon: RotateCcw },
]

// Rows of the comparison table: Retail, OEM, Volume, Used.
const compareValues = [
  [true, true, true, true],
  [true, false, true, true],
  [false, false, true, true],
  [false, true, false, true],
  [false, false, true, true],
]

type Rec = { name: string; text: string }

function recommend(ans: number[], recs: { sub: Rec; retail: Rec; volume: Rec; used: Rec }) {
  if (ans[2] === 1) return recs.sub
  if (ans[0] === 0 && ans[1] === 0) return recs.retail
  if (ans[1] === 1) return recs.volume
  return recs.used
}

const copy = {
  en: {
    eyebrow: 'License Guide',
    title1: 'Licensing, ',
    title2: 'explained simply.',
    text: 'Retail, OEM, Volume, used – what do they mean, and which one is right for you? Here is everything you need to buy with confidence.',
    typesEyebrow: 'License types',
    typesTitle: 'Five kinds of licenses. Pick one to learn more.',
    advantages: 'Advantages',
    keepInMind: 'Keep in mind',
    types: [
      {
        name: 'Retail',
        short: 'One license, one user – transferable.',
        text: 'A retail (FPP) license is bought by an individual or business and tied to the buyer, not the device. You can uninstall it from one PC and activate it on another.',
        good: ['Can move to a new PC', 'Ideal for home and small offices', 'Perpetual – pay once'],
        watch: ['Usually the highest price per seat'],
      },
      {
        name: 'OEM',
        short: 'Tied to the first device it activates on.',
        text: 'OEM licenses are meant to be pre-installed by hardware makers. Once activated they belong to that machine and normally end their life with it.',
        good: ['Lowest price', 'Fine for new hardware'],
        watch: ['Not transferable to another PC', 'Support comes from the hardware maker'],
      },
      {
        name: 'Volume / LTSC',
        short: 'Built for businesses with many seats.',
        text: 'Volume licenses let organisations deploy the same product on many devices with central activation (MAK or KMS). LTSC editions receive security updates for years without feature changes.',
        good: ['Central deployment & activation', 'Long-term stable editions', 'Downgrade rights'],
        watch: ['Activation needs some IT knowledge'],
      },
      {
        name: 'Used / Remarketed',
        short: 'Genuine licenses, resold legally – for less.',
        text: 'When a company no longer needs its perpetual licenses, they can be resold. In the EU, reselling perpetual software licenses is permitted when the original owner stops using them. We document the full chain of ownership for you.',
        good: ['Save up to 60%', 'Full ownership documentation', 'Same product, same rights'],
        watch: ['Availability varies by version'],
      },
      {
        name: 'Subscription',
        short: 'Pay monthly or yearly, always up to date.',
        text: 'Cloud subscriptions such as Microsoft 365 are rented, not owned. You get the newest version and cloud services, but access stops when you stop paying.',
        good: ['Always the latest version', 'Cloud services included'],
        watch: ['Ongoing costs', 'No ownership'],
      },
    ],
    glanceEyebrow: 'At a glance',
    glanceTitle: 'How they compare.',
    compareHead: ['', 'Retail', 'OEM', 'Volume', 'Used'],
    compareRows: ['Perpetual', 'Transferable to new PC', 'Multiple seats in one key', 'Lowest cost per seat', 'Best for businesses'],
    yes: 'Yes',
    no: 'No',
    finderEyebrow: 'License finder',
    finderTitle: 'Which license fits you? Find out in 3 clicks.',
    finderText: 'Answer three quick questions and we will point you in the right direction.',
    questionOf: (n: number, total: number) => `Question ${n} of ${total}`,
    quiz: [
      { q: 'Who will use the software?', a: ['Just me / my household', 'My company'] },
      { q: 'How many computers?', a: ['1 – 4', '5 or more'] },
      { q: 'What matters most?', a: ['Lowest price', 'Always the newest version'] },
    ],
    weRecommend: 'We recommend',
    recs: {
      sub: { name: 'Subscription', text: 'You want the newest features and cloud services – a subscription fits best.' },
      retail: { name: 'Retail', text: 'A retail license is simple, transferable and yours forever.' },
      volume: { name: 'Used / Volume', text: 'For several seats, remarketed volume licenses give you the most value.' },
      used: { name: 'Used / Remarketed', text: 'You get genuine perpetual licenses at a fraction of the price.' },
    },
    browse: 'Browse products',
    startOver: 'Start over',
    faqTitle: 'Questions we hear a lot.',
    faqNoAnswer: 'Can’t find your answer?',
    askTeam: 'Ask our team',
    faqs: [
      ['Is buying used software legal?', 'Yes. In the EU, perpetual software licenses may be resold once the original owner has stopped using them. We supply documentation that shows the license history.'],
      ['What documents do I receive?', 'You receive an invoice, the license key or keys, download links, an activation guide and, for remarketed licenses, a transfer certificate.'],
      ['Can I downgrade to an older version?', 'Volume licenses usually include downgrade rights, so you can run an older version with a newer license. Ask us if you are unsure.'],
      ['How quickly will I get my license?', 'Most orders confirmed during business hours are delivered the same day by e-mail.'],
      ['What if activation fails?', 'Our support team helps you step by step. If a key cannot be activated, we replace it.'],
    ],
  },
  de: {
    eyebrow: 'Lizenz-Ratgeber',
    title1: 'Lizenzierung, ',
    title2: 'einfach erklärt.',
    text: 'Retail, OEM, Volumen, gebraucht – was bedeutet das, und was passt zu Ihnen? Hier finden Sie alles, um sicher einzukaufen.',
    typesEyebrow: 'Lizenzarten',
    typesTitle: 'Fünf Lizenzarten. Wählen Sie eine aus, um mehr zu erfahren.',
    advantages: 'Vorteile',
    keepInMind: 'Gut zu wissen',
    types: [
      {
        name: 'Retail',
        short: 'Eine Lizenz, ein Nutzer – übertragbar.',
        text: 'Eine Retail-Lizenz (FPP) wird von einer Person oder einem Unternehmen gekauft und ist an den Käufer gebunden, nicht an das Gerät. Sie können sie auf einem PC deinstallieren und auf einem anderen aktivieren.',
        good: ['Auf einen neuen PC übertragbar', 'Ideal für Zuhause und kleine Büros', 'Dauerlizenz – einmal zahlen'],
        watch: ['Meist der höchste Preis pro Arbeitsplatz'],
      },
      {
        name: 'OEM',
        short: 'An das erste Gerät gebunden, auf dem sie aktiviert wird.',
        text: 'OEM-Lizenzen sind für die Vorinstallation durch Hardwarehersteller gedacht. Einmal aktiviert, gehören sie zu diesem Gerät und enden in der Regel mit ihm.',
        good: ['Niedrigster Preis', 'Gut für neue Hardware'],
        watch: ['Nicht auf einen anderen PC übertragbar', 'Support kommt vom Hardwarehersteller'],
      },
      {
        name: 'Volumen / LTSC',
        short: 'Für Unternehmen mit vielen Arbeitsplätzen.',
        text: 'Mit Volumenlizenzen können Organisationen dasselbe Produkt auf vielen Geräten mit zentraler Aktivierung (MAK oder KMS) bereitstellen. LTSC-Editionen erhalten jahrelang Sicherheitsupdates ohne Funktionsänderungen.',
        good: ['Zentrale Bereitstellung & Aktivierung', 'Langfristig stabile Editionen', 'Downgrade-Rechte'],
        watch: ['Aktivierung erfordert etwas IT-Wissen'],
      },
      {
        name: 'Gebraucht',
        short: 'Originallizenzen, legal weiterverkauft – günstiger.',
        text: 'Wenn ein Unternehmen seine Dauerlizenzen nicht mehr benötigt, dürfen sie weiterverkauft werden. In der EU ist der Weiterverkauf von Dauerlizenzen erlaubt, sobald der ursprüngliche Eigentümer sie nicht mehr nutzt. Wir dokumentieren die gesamte Eigentumskette für Sie.',
        good: ['Bis zu 60 % sparen', 'Vollständige Eigentumsdokumentation', 'Gleiches Produkt, gleiche Rechte'],
        watch: ['Verfügbarkeit je nach Version unterschiedlich'],
      },
      {
        name: 'Abonnement',
        short: 'Monatlich oder jährlich zahlen, immer aktuell.',
        text: 'Cloud-Abonnements wie Microsoft 365 werden gemietet, nicht gekauft. Sie erhalten stets die neueste Version und Cloud-Dienste – der Zugriff endet jedoch, sobald Sie nicht mehr zahlen.',
        good: ['Immer die neueste Version', 'Cloud-Dienste inklusive'],
        watch: ['Laufende Kosten', 'Kein Eigentum'],
      },
    ],
    glanceEyebrow: 'Auf einen Blick',
    glanceTitle: 'Der Vergleich.',
    compareHead: ['', 'Retail', 'OEM', 'Volumen', 'Gebraucht'],
    compareRows: ['Dauerlizenz', 'Auf neuen PC übertragbar', 'Mehrere Plätze mit einem Key', 'Niedrigste Kosten pro Platz', 'Ideal für Unternehmen'],
    yes: 'Ja',
    no: 'Nein',
    finderEyebrow: 'Lizenz-Finder',
    finderTitle: 'Welche Lizenz passt zu Ihnen? In 3 Klicks zur Antwort.',
    finderText: 'Beantworten Sie drei kurze Fragen und wir zeigen Ihnen die richtige Richtung.',
    questionOf: (n: number, total: number) => `Frage ${n} von ${total}`,
    quiz: [
      { q: 'Wer wird die Software nutzen?', a: ['Nur ich / mein Haushalt', 'Mein Unternehmen'] },
      { q: 'Wie viele Computer?', a: ['1 – 4', '5 oder mehr'] },
      { q: 'Was ist Ihnen am wichtigsten?', a: ['Niedrigster Preis', 'Immer die neueste Version'] },
    ],
    weRecommend: 'Unsere Empfehlung',
    recs: {
      sub: { name: 'Abonnement', text: 'Sie möchten die neuesten Funktionen und Cloud-Dienste – ein Abonnement passt am besten.' },
      retail: { name: 'Retail', text: 'Eine Retail-Lizenz ist einfach, übertragbar und gehört Ihnen für immer.' },
      volume: { name: 'Gebraucht / Volumen', text: 'Für mehrere Arbeitsplätze bieten gebrauchte Volumenlizenzen den größten Mehrwert.' },
      used: { name: 'Gebraucht', text: 'Sie erhalten originale Dauerlizenzen zu einem Bruchteil des Preises.' },
    },
    browse: 'Produkte ansehen',
    startOver: 'Neu starten',
    faqTitle: 'Häufig gestellte Fragen.',
    faqNoAnswer: 'Ihre Frage ist nicht dabei?',
    askTeam: 'Fragen Sie unser Team',
    faqs: [
      ['Ist der Kauf gebrauchter Software legal?', 'Ja. In der EU dürfen Dauerlizenzen weiterverkauft werden, sobald der ursprüngliche Eigentümer sie nicht mehr nutzt. Wir liefern eine Dokumentation, die die Lizenzhistorie belegt.'],
      ['Welche Unterlagen erhalte ich?', 'Sie erhalten eine Rechnung, den bzw. die Lizenzkeys, Download-Links, eine Aktivierungsanleitung und bei gebrauchten Lizenzen ein Übertragungszertifikat.'],
      ['Kann ich auf eine ältere Version downgraden?', 'Volumenlizenzen enthalten in der Regel Downgrade-Rechte, sodass Sie mit einer neueren Lizenz eine ältere Version nutzen können. Fragen Sie uns, wenn Sie unsicher sind.'],
      ['Wie schnell erhalte ich meine Lizenz?', 'Die meisten Bestellungen, die während der Geschäftszeiten bestätigt werden, liefern wir noch am selben Tag per E-Mail.'],
      ['Was, wenn die Aktivierung fehlschlägt?', 'Unser Support-Team hilft Ihnen Schritt für Schritt. Lässt sich ein Key nicht aktivieren, ersetzen wir ihn.'],
    ],
  },
}

export default function Licenses() {
  const c = useCopy(copy)
  const [active, setActive] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const meta = typeMeta[active]
  const current = c.types[active]
  const done = answers.length === c.quiz.length
  const result = done ? recommend(answers, c.recs) : null

  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        title={
          <>
            {c.title1}
            <span className="hl">{c.title2}</span>
          </>
        }
        text={c.text}
      />

      {/* TYPE EXPLORER */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{c.typesEyebrow}</span>
            <h2>{c.typesTitle}</h2>
          </Reveal>
          <div className="explorer">
            <div className="explorer__tabs" role="tablist">
              {typeMeta.map(({ id, icon: Icon }, i) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={active === i}
                  className={`explorer__tab ${active === i ? 'is-active' : ''}`}
                  onClick={() => setActive(i)}
                >
                  <Icon size={20} />
                  <span>
                    <strong>{c.types[i].name}</strong>
                    <small>{c.types[i].short}</small>
                  </span>
                </button>
              ))}
            </div>
            <div className="explorer__panel" key={meta.id}>
              {meta.logo ? (
                <img src={meta.logo} alt="Microsoft Open License" className="explorer__logo" />
              ) : (
                <meta.icon size={40} className="explorer__big-icon" />
              )}
              <h3>{current.name}</h3>
              <p>{current.text}</p>
              <div className="explorer__cols">
                <div>
                  <h4>{c.advantages}</h4>
                  <ul>
                    {current.good.map((g) => (
                      <li key={g}>
                        <Check size={16} /> {g}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>{c.keepInMind}</h4>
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
            <span className="eyebrow">{c.glanceEyebrow}</span>
            <h2>{c.glanceTitle}</h2>
          </Reveal>
          <Reveal className="table-wrap">
            <table className="compare">
              <thead>
                <tr>
                  {c.compareHead.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareValues.map((row, r) => (
                  <tr key={r}>
                    <td>{c.compareRows[r]}</td>
                    {row.map((cell, i) => (
                      <td key={i}>
                        {cell ? (
                          <span className="yes" title={c.yes}>
                            <Check size={16} />
                          </span>
                        ) : (
                          <span className="no" title={c.no}>
                            <X size={16} />
                          </span>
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
            <span className="eyebrow">{c.finderEyebrow}</span>
            <h2>{c.finderTitle}</h2>
            <p className="muted">{c.finderText}</p>
          </Reveal>
          <div className="quiz">
            <div className="quiz__progress">
              <span style={{ width: `${(answers.length / c.quiz.length) * 100}%` }} />
            </div>
            {!done ? (
              <>
                <small>{c.questionOf(answers.length + 1, c.quiz.length)}</small>
                <h3>{c.quiz[answers.length].q}</h3>
                <div className="quiz__answers">
                  {c.quiz[answers.length].a.map((a, i) => (
                    <button key={a} onClick={() => setAnswers([...answers, i])}>
                      {a} <ArrowRight size={16} />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="quiz__result">
                <small>{c.weRecommend}</small>
                <h3>{result!.name}</h3>
                <p>{result!.text}</p>
                <div className="hero__ctas">
                  <Link to="/shop" className="btn btn--orange">
                    {c.browse}
                  </Link>
                  <button className="btn btn--outline" onClick={() => setAnswers([])}>
                    {c.startOver}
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
            <h2>{c.faqTitle}</h2>
            <p className="muted">{c.faqNoAnswer}</p>
            <Link to="/contact" className="link-arrow">
              {c.askTeam} <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="faq">
            {c.faqs.map(([q, a], i) => (
              <div key={i} className={`faq__item ${openFaq === i ? 'is-open' : ''}`}>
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

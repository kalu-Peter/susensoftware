import { Link } from 'react-router'
import {
  ArrowRight,
  BadgeCheck,
  Headset,
  KeyRound,
  LayoutGrid,
  Monitor,
  Server,
  ShieldCheck,
  Zap,
  Search,
  Mail,
  Download,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import { useCatalog } from '../data/products'
import { useCopy } from '../i18n/lang'
import ws2022Dc from '../assets/products/windows-server-2022-datacenter.jpg'
import sqlCal from '../assets/products/sql-server-2022-device-cal.jpg'
import ws2025Std from '../assets/products/windows-server-2025-standard.jpg'
import office2024Std from '../assets/products/office-2024-standard.jpg'
import win11Pro from '../assets/products/windows-11-pro.jpg'
import office2024Pro from '../assets/products/office-2024-professional-plus.jpg'

const marquee = [
  'Office 2024 Pro Plus',
  'Windows 11 Pro',
  'Windows Server 2025',
  'Server 2025 User CAL',
  'RDS 2025 Device CAL',
  'SQL Server 2025',
  'Windows 11 Enterprise',
]

// Box shots shown above the used-license list (decorative examples of what we carry).
const usedShots = [
  { src: ws2025Std, alt: 'Windows Server 2025 Standard' },
  { src: sqlCal, alt: 'SQL Server 2022 Standard Device CAL' },
  { src: ws2022Dc, alt: 'Windows Server 2022 Datacenter' },
  { src: office2024Std, alt: 'Office 2024 Standard LTSC' },
]

// Current used-license highlights shown in the "Used software" section (notes live in `copy`).
const usedIds = ['ws-2025-user-cal', 'rds-2025-device-cal', 'ws-2025-dc-2core', 'sql-2025-std-2core', 'sql-2025-std']

const bento = [
  { cat: 'office', icon: LayoutGrid, cls: 'bento__item--big', img: office2024Std },
  { cat: 'windows', icon: Monitor, cls: 'bento__item--blue', img: win11Pro },
  { cat: 'server', icon: Server, cls: 'bento__item--dark', img: ws2025Std },
]

const stepIcons = [Search, Mail, Download]
const perkIcons = [ShieldCheck, Zap, Headset, BadgeCheck]

const copy = {
  en: {
    heroEyebrow: 'Licenses delivered same day',
    heroTitle1: 'Genuine software.',
    heroTitle2: 'Smarter prices.',
    heroText:
      'License packages for companies and public-sector organisations with more than 200 licenses – Microsoft Office, Windows and Server, genuine and audit-proof. Trading used software since 2008.',
    explore: 'Explore the shop',
    howLicensing: 'How licensing works',
    verified: 'Verified',
    deliveredIn: 'Delivered in 4 min',
    genuine: 'Genuine',
    chipA: 'Instant e-mail delivery',
    chipB: 'Audit-proof',
    usedEyebrow: 'Used software',
    usedTitle: 'Looking for used software licenses?',
    usedText1:
      'Then you have come to the right place. Here you will find used software at affordable prices including server licenses, CALs or Office licenses.',
    usedText2:
      'We specialise in Microsoft license packages for larger companies and government organisations with more than 200 licenses.',
    usedCta: 'See our current selection',
    available: 'Currently available:',
    usedNotes: ['from 500 units', 'from 500 units', '2-Core, from 50 units', '2-Core, without Software Assurance', 'without Software Assurance'],
    offerEyebrow: 'What we offer',
    offerTitle: 'Everything your business runs on.',
    bento: [
      { title: 'Microsoft Office', text: 'Word, Excel, Outlook, PowerPoint – 2019 to 2024.' },
      { title: 'Windows', text: 'Pro & Enterprise.' },
      { title: 'Server & CALs', text: 'Windows Server, SQL Server & CALs.' },
    ],
    shop: 'Shop',
    dealTag: 'Offer of the week',
    dealText: (offer?: string) => `${offer} – ask for your personal price.`,
    dealCta: 'Request an offer',
    stepsEyebrow: 'How it works',
    stepsTitle: 'From inquiry to key in three steps.',
    stepsText: 'No complicated portals, no waiting weeks. We keep buying software simple.',
    askExpert: 'Ask an expert',
    steps: [
      { title: 'Pick your software', text: 'Browse the shop and click “Request” on the product you need.' },
      { title: 'Get your personal offer', text: 'Send us a short inquiry – we reply with a price and all license details.' },
      { title: 'Receive your key', text: 'Keys, download links and an activation guide land in your inbox – usually within hours.' },
    ],
    bestEyebrow: 'Bestsellers',
    bestTitle: 'Popular right now.',
    seeAll: 'See all products',
    perks: [
      { title: '100% genuine', text: 'Every key is original and traceable, with documentation for audits.' },
      { title: 'Fast delivery', text: 'Most orders are delivered by e-mail the same business day.' },
      { title: 'Real support', text: 'Talk to experts who help with installation and activation.' },
      { title: 'Fair prices', text: 'Save up to 60% compared to buying new retail licenses.' },
    ],
    ctaTitle: 'Not sure which license you need?',
    ctaText: 'Tell us about your setup and get a free, no-obligation recommendation.',
    ctaAdvice: 'Get free advice',
    ctaGuide: 'Read the guide',
  },
  de: {
    heroEyebrow: 'Lizenzen noch am selben Tag',
    heroTitle1: 'Original-Software.',
    heroTitle2: 'Clevere Preise.',
    heroText:
      'Lizenzpakete für Unternehmen und öffentliche Einrichtungen mit mehr als 200 Lizenzen – Microsoft Office, Windows und Server, original und revisionssicher. Handel mit gebrauchter Software seit 2008.',
    explore: 'Zum Shop',
    howLicensing: 'So funktioniert Lizenzierung',
    verified: 'Geprüft',
    deliveredIn: 'Geliefert in 4 Min.',
    genuine: 'Original',
    chipA: 'Sofortige Lieferung per E-Mail',
    chipB: 'Revisionssicher',
    usedEyebrow: 'Gebrauchte Software',
    usedTitle: 'Sie suchen gebrauchte Softwarelizenzen?',
    usedText1:
      'Dann sind Sie bei uns genau richtig. Hier finden Sie gebrauchte Software zu günstigen Preisen – darunter Serverlizenzen, CALs und Office-Lizenzen.',
    usedText2:
      'Wir haben uns auf Microsoft-Lizenzpakete für größere Unternehmen und Behörden mit mehr als 200 Lizenzen spezialisiert.',
    usedCta: 'Aktuelles Angebot ansehen',
    available: 'Aktuell verfügbar:',
    usedNotes: ['ab 500 Stück', 'ab 500 Stück', '2 Kerne, ab 50 Stück', '2 Kerne, ohne Software Assurance', 'ohne Software Assurance'],
    offerEyebrow: 'Unser Angebot',
    offerTitle: 'Alles, womit Ihr Unternehmen arbeitet.',
    bento: [
      { title: 'Microsoft Office', text: 'Word, Excel, Outlook, PowerPoint – 2019 bis 2024.' },
      { title: 'Windows', text: 'Pro & Enterprise.' },
      { title: 'Server & CALs', text: 'Windows Server, SQL Server & CALs.' },
    ],
    shop: 'Zum Shop',
    dealTag: 'Angebot der Woche',
    dealText: (offer?: string) => `${offer} – fragen Sie Ihren persönlichen Preis an.`,
    dealCta: 'Angebot anfragen',
    stepsEyebrow: 'So funktioniert’s',
    stepsTitle: 'In drei Schritten von der Anfrage zum Key.',
    stepsText: 'Keine komplizierten Portale, keine wochenlangen Wartezeiten. Bei uns ist Softwarekauf einfach.',
    askExpert: 'Experten fragen',
    steps: [
      { title: 'Software auswählen', text: 'Stöbern Sie im Shop und klicken Sie beim gewünschten Produkt auf „Anfragen“.' },
      { title: 'Persönliches Angebot erhalten', text: 'Senden Sie uns eine kurze Anfrage – wir antworten mit Preis und allen Lizenzdetails.' },
      { title: 'Key erhalten', text: 'Keys, Download-Links und eine Aktivierungsanleitung kommen per E-Mail – meist innerhalb weniger Stunden.' },
    ],
    bestEyebrow: 'Bestseller',
    bestTitle: 'Gerade besonders gefragt.',
    seeAll: 'Alle Produkte ansehen',
    perks: [
      { title: '100 % original', text: 'Jeder Key ist original und nachvollziehbar – mit Dokumentation für Audits.' },
      { title: 'Schnelle Lieferung', text: 'Die meisten Bestellungen liefern wir noch am selben Werktag per E-Mail.' },
      { title: 'Echter Support', text: 'Sprechen Sie mit Experten, die bei Installation und Aktivierung helfen.' },
      { title: 'Faire Preise', text: 'Sparen Sie bis zu 60 % gegenüber neuen Retail-Lizenzen.' },
    ],
    ctaTitle: 'Nicht sicher, welche Lizenz Sie brauchen?',
    ctaText: 'Erzählen Sie uns von Ihrer IT-Umgebung und erhalten Sie eine kostenlose, unverbindliche Empfehlung.',
    ctaAdvice: 'Kostenlose Beratung',
    ctaGuide: 'Zum Ratgeber',
  },
}

export default function Home() {
  const c = useCopy(copy)
  const { products, getProduct } = useCatalog()
  const featured = products.filter((p) => p.popular)
  const deal = getProduct('office-2024-pro')!
  const usedPicks = usedIds.map((id, i) => ({ id, note: c.usedNotes[i], product: getProduct(id)! }))

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="eyebrow eyebrow--light">
              <span className="dot" /> {c.heroEyebrow}
            </span>
            <h1>
              {c.heroTitle1}
              <br />
              <span className="hl">{c.heroTitle2}</span>
            </h1>
            <p>{c.heroText}</p>
            <div className="hero__ctas">
              <Link to="/shop" className="btn btn--orange btn--lg">
                {c.explore} <ArrowRight size={18} />
              </Link>
              <Link to="/licenses" className="btn btn--ghost btn--lg">
                {c.howLicensing}
              </Link>
            </div>
          </div>

          <div className="hero__visual" aria-hidden="true">
            <div className="keycard keycard--back">
              <img className="keycard__img" src={ws2025Std} alt="" />
              <span className="keycard__label">Windows Server 2025</span>
              <code>XXXXX-XXXXX-XXXXX</code>
            </div>
            <div className="keycard keycard--mid">
              <img className="keycard__img" src={win11Pro} alt="" />
              <span className="keycard__label">Windows 11 Pro</span>
              <code>XXXXX-XXXXX-XXXXX</code>
            </div>
            <div className="keycard keycard--front">
              <div className="keycard__row">
                <img className="keycard__img keycard__img--front" src={office2024Pro} alt="" />
                <span className="pill pill--teal">
                  <BadgeCheck size={13} /> {c.verified}
                </span>
              </div>
              <span className="keycard__label">Office 2024 Professional Plus</span>
              <code>
                7H2KQ-<i>•••••</i>-<i>•••••</i>-M9X4P
              </code>
              <div className="keycard__row keycard__meta">
                <span>{c.deliveredIn}</span>
                <strong>{c.genuine}</strong>
              </div>
            </div>
            <div className="float-chip float-chip--a">
              <Zap size={14} /> {c.chipA}
            </div>
            <div className="float-chip float-chip--b">
              <ShieldCheck size={14} /> {c.chipB}
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i}>
              {m} <KeyRound size={14} />
            </span>
          ))}
        </div>
      </div>

      {/* USED SOFTWARE */}
      <section className="section">
        <div className="container used">
          <Reveal className="used__copy">
            <span className="eyebrow">{c.usedEyebrow}</span>
            <h2>{c.usedTitle}</h2>
            <p>{c.usedText1}</p>
            <p>{c.usedText2}</p>
            <Link to="/shop?cat=server" className="btn btn--primary">
              {c.usedCta} <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Reveal delay={120} className="used__list">
            <div className="used__shots">
              {usedShots.map((s) => (
                <img key={s.alt} src={s.src} alt={s.alt} loading="lazy" />
              ))}
            </div>
            <h3>{c.available}</h3>
            <ul>
              {usedPicks.map(({ id, note, product }) => (
                <li key={id}>
                  <Link to={`/contact?product=${id}`}>
                    <span>
                      <strong>{product.name}</strong>
                      <small>{note}</small>
                    </span>
                    <ArrowRight size={18} />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* BENTO CATEGORIES */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{c.offerEyebrow}</span>
            <h2>{c.offerTitle}</h2>
          </Reveal>
          <div className="bento">
            {bento.map(({ cat, icon: Icon, cls, img }, i) => (
              <Reveal key={cat} delay={i * 70} className={`bento__item ${cls}`}>
                <Link to={`/shop?cat=${cat}`}>
                  {img ? (
                    <span className="bento__img">
                      <img src={img} alt="" loading="lazy" />
                    </span>
                  ) : (
                    <span className="bento__icon">
                      <Icon size={24} />
                    </span>
                  )}
                  <h3>{c.bento[i].title}</h3>
                  <p>{c.bento[i].text}</p>
                  <span className="bento__go">
                    {c.shop} <ArrowRight size={16} />
                  </span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={350} className="bento__item bento__item--deal">
              <Link to={`/contact?product=${deal.id}`}>
                {deal.image && (
                  <span className="bento__img">
                    <img src={deal.image} alt="" loading="lazy" />
                  </span>
                )}
                <span className="tag tag--amber">{c.dealTag}</span>
                <h3>{deal.name}</h3>
                <p>{c.dealText(deal.offer)}</p>
                <span className="bento__go">
                  {c.dealCta} <ArrowRight size={16} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="section section--tint">
        <div className="container steps">
          <Reveal className="steps__intro">
            <span className="eyebrow">{c.stepsEyebrow}</span>
            <h2>{c.stepsTitle}</h2>
            <p>{c.stepsText}</p>
            <Link to="/contact" className="btn btn--primary">
              {c.askExpert}
            </Link>
          </Reveal>
          <ol className="steps__list">
            {c.steps.map(({ title, text }, i) => {
              const Icon = stepIcons[i]
              return (
                <Reveal key={i} delay={i * 100}>
                  <li className="step">
                    <span className="step__num">0{i + 1}</span>
                    <div>
                      <h3>
                        <Icon size={18} /> {title}
                      </h3>
                      <p>{text}</p>
                    </div>
                  </li>
                </Reveal>
              )
            })}
          </ol>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head section-head--row">
            <div>
              <span className="eyebrow">{c.bestEyebrow}</span>
              <h2>{c.bestTitle}</h2>
            </div>
            <Link to="/shop" className="link-arrow">
              {c.seeAll} <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="product-grid">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PERKS */}
      <section className="section section--navy">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container">
          <div className="perks">
            {c.perks.map(({ title, text }, i) => {
              const Icon = perkIcons[i]
              return (
                <Reveal key={i} delay={i * 80} className="perk">
                  <Icon size={26} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container">
        <Reveal className="cta-band">
          <div>
            <h2>{c.ctaTitle}</h2>
            <p>{c.ctaText}</p>
          </div>
          <div className="cta-band__actions">
            <Link to="/contact" className="btn btn--white btn--lg">
              {c.ctaAdvice}
            </Link>
            <Link to="/licenses" className="btn btn--ghost btn--lg">
              {c.ctaGuide}
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}

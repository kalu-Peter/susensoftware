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
  Star,
  Search,
  Mail,
  Download,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import { getProduct, products } from '../data/products'

const marquee = [
  'Office 2024 Pro Plus',
  'Windows 11 Pro',
  'Windows Server 2025',
  'Server 2025 User CAL',
  'RDS 2025 Device CAL',
  'SQL Server 2025',
  'Windows 11 Enterprise',
]

// Current used-license highlights shown in the "Used software" section.
const usedHighlights = [
  { id: 'ws-2025-user-cal', note: 'from 500 units' },
  { id: 'rds-2025-device-cal', note: 'from 500 units' },
  { id: 'ws-2025-dc-2core', note: '2-Core, from 50 units' },
  { id: 'sql-2025-std-2core', note: '2-Core, without Software Assurance' },
  { id: 'sql-2025-std', note: 'without Software Assurance' },
]

const bento = [
  { cat: 'office', title: 'Microsoft Office', text: 'Word, Excel, Outlook, PowerPoint – 2019 to 2024.', icon: LayoutGrid, cls: 'bento__item--big' },
  { cat: 'windows', title: 'Windows', text: 'Home, Pro & Enterprise.', icon: Monitor, cls: 'bento__item--blue' },
  { cat: 'server', title: 'Server & CALs', text: 'Windows Server, SQL Server & CALs.', icon: Server, cls: 'bento__item--dark' },
]

const steps = [
  { icon: Search, title: 'Pick your software', text: 'Browse the shop and click “Request” on the product you need.' },
  { icon: Mail, title: 'Get your personal offer', text: 'Send us a short inquiry – we reply with a price and all license details.' },
  { icon: Download, title: 'Receive your key', text: 'Keys, download links and an activation guide land in your inbox – usually within hours.' },
]

const perks = [
  { icon: ShieldCheck, title: '100% genuine', text: 'Every key is original and traceable, with documentation for audits.' },
  { icon: Zap, title: 'Fast delivery', text: 'Most orders are delivered by e-mail the same business day.' },
  { icon: Headset, title: 'Real support', text: 'Talk to experts who help with installation and activation.' },
  { icon: BadgeCheck, title: 'Fair prices', text: 'Save up to 60% compared to buying new retail licenses.' },
]

const reviews = [
  { name: 'IT Manager', company: 'Logistics company', text: 'We licensed 40 workstations with Office 2024 in a single afternoon. Clear documents, no surprises.' },
  { name: 'Managing Director', company: 'Accounting firm', text: 'Friendly advice on which licenses we actually needed. That alone saved us a lot of money.' },
  { name: 'Freelance Designer', company: 'Self-employed', text: 'Windows 11 Pro key arrived within minutes and activated on the first try.' },
]

export default function Home() {
  const featured = products.filter((p) => p.popular)
  const deal = products.find((p) => p.id === 'office-2024-pro')!
  const usedPicks = usedHighlights.map((h) => ({ ...h, product: getProduct(h.id)! }))

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="hero__glow" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="eyebrow eyebrow--light">
              <span className="dot" /> Licenses delivered same day
            </span>
            <h1>
              Genuine software.
              <br />
              <span className="hl">Smarter prices.</span>
            </h1>
            <p>
              Microsoft Office, Windows and Server licenses for teams of every size – original, audit-proof and in
              your inbox within hours.
            </p>
            <div className="hero__ctas">
              <Link to="/shop" className="btn btn--orange btn--lg">
                Explore the shop <ArrowRight size={18} />
              </Link>
              <Link to="/licenses" className="btn btn--ghost btn--lg">
                How licensing works
              </Link>
            </div>
          </div>

          <div className="hero__visual" aria-hidden="true">
            <div className="keycard keycard--back">
              <span className="keycard__label">Windows Server 2025</span>
              <code>XXXXX-XXXXX-XXXXX</code>
            </div>
            <div className="keycard keycard--mid">
              <span className="keycard__label">Windows 11 Pro</span>
              <code>XXXXX-XXXXX-XXXXX</code>
            </div>
            <div className="keycard keycard--front">
              <div className="keycard__row">
                <KeyRound size={22} />
                <span className="pill pill--teal">
                  <BadgeCheck size={13} /> Verified
                </span>
              </div>
              <span className="keycard__label">Office 2024 Professional Plus</span>
              <code>
                7H2KQ-<i>•••••</i>-<i>•••••</i>-M9X4P
              </code>
              <div className="keycard__row keycard__meta">
                <span>Delivered in 4 min</span>
                <strong>Genuine</strong>
              </div>
            </div>
            <div className="float-chip float-chip--a">
              <Zap size={14} /> Instant e-mail delivery
            </div>
            <div className="float-chip float-chip--b">
              <ShieldCheck size={14} /> Audit-proof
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
            <span className="eyebrow">Used software</span>
            <h2>Looking for used software licenses?</h2>
            <p>
              Then you have come to the right place. Here you will find used software at affordable prices – for
              example server licenses, CALs or Office licenses.
            </p>
            <p>We specialise in products from the world&rsquo;s leading software manufacturer, Microsoft.</p>
            <Link to="/shop?cat=server" className="btn btn--primary">
              See our current selection <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Reveal delay={120} className="used__list">
            <h3>Currently available, for example:</h3>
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
            <span className="eyebrow">What we offer</span>
            <h2>Everything your business runs on.</h2>
          </Reveal>
          <div className="bento">
            {bento.map(({ cat, title, text, icon: Icon, cls }, i) => (
              <Reveal key={cat} delay={i * 70} className={`bento__item ${cls}`}>
                <Link to={`/shop?cat=${cat}`}>
                  <span className="bento__icon">
                    <Icon size={24} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="bento__go">
                    Shop <ArrowRight size={16} />
                  </span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={350} className="bento__item bento__item--deal">
              <Link to={`/contact?product=${deal.id}`}>
                <span className="tag tag--amber">Offer of the week</span>
                <h3>{deal.name}</h3>
                <p>{deal.offer} – ask for your personal price.</p>
                <span className="bento__go">
                  Request an offer <ArrowRight size={16} />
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
            <span className="eyebrow">How it works</span>
            <h2>From inquiry to key in three steps.</h2>
            <p>No complicated portals, no waiting weeks. We keep buying software simple.</p>
            <Link to="/contact" className="btn btn--primary">
              Ask an expert
            </Link>
          </Reveal>
          <ol className="steps__list">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 100}>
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
            ))}
          </ol>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head section-head--row">
            <div>
              <span className="eyebrow">Bestsellers</span>
              <h2>Popular right now.</h2>
            </div>
            <Link to="/shop" className="link-arrow">
              See all products <ArrowRight size={16} />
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
            {perks.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 80} className="perk">
                <Icon size={26} />
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Customer voices</span>
            <h2>People like buying from us.</h2>
          </Reveal>
          <div className="reviews">
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 90} className="review">
                <div className="stars">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} size={14} fill="currentColor" />
                  ))}
                </div>
                <p>“{r.text}”</p>
                <footer>
                  <strong>{r.name}</strong>
                  <span>{r.company}</span>
                </footer>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container">
        <Reveal className="cta-band">
          <div>
            <h2>Not sure which license you need?</h2>
            <p>Tell us about your setup and get a free, no-obligation recommendation.</p>
          </div>
          <div className="cta-band__actions">
            <Link to="/contact" className="btn btn--white btn--lg">
              Get free advice
            </Link>
            <Link to="/licenses" className="btn btn--ghost btn--lg">
              Read the guide
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}

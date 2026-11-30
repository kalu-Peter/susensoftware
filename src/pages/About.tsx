import { Link } from 'react-router'
import { ArrowRight, Handshake, Leaf, Lightbulb, ShieldCheck } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { useCopy } from '../i18n/lang'

const valueIcons = [ShieldCheck, Lightbulb, Handshake, Leaf]

const copy = {
  en: {
    eyebrow: 'About Us',
    title1: 'License packages ',
    title2: 'for larger organisations.',
    text: 'Since 2008 we have been trading used software. Today we specialise in license packages for companies and public-sector organisations with more than 200 licenses.',
    storyEyebrow: 'Our story',
    storyTitle: 'Trading used software since 2008.',
    story1:
      'Herr Susen has been dealing in second-hand software since 2008. Over the years we have helped organisations buy genuine licenses for far less than new – and helped others turn licenses they no longer need back into budget.',
    story2:
      'Today Susen Software specialises in license packages for larger companies and government organisations. We work with customers who need more than 200 licenses, source genuine volumes, document the full chain of ownership and stay with you through deployment and audits.',
    talk: 'Talk to us',
    stats: [
      ['2008', 'Trading used software since'],
      ['200+', 'Licenses per customer'],
      ['B2B', 'Companies & public sector only'],
      ['100%', 'Documented chain of ownership'],
    ],
    valuesEyebrow: 'What we stand for',
    valuesTitle: 'Our values.',
    values: [
      { title: 'Honesty first', text: 'Only genuine, traceable licenses. If something is not right for you, we say so.' },
      { title: 'Clarity', text: 'Licensing is confusing. We explain it in plain language, without the jargon.' },
      { title: 'Partnership', text: 'We stay with you after the sale – for activation, audits and the next upgrade.' },
      { title: 'Sustainable IT', text: 'Reusing licenses keeps good software working longer and budgets healthier.' },
    ],
    journeyEyebrow: 'Our journey',
    journeyTitle: 'How we got here.',
    timeline: [
      ['2008', 'Herr Susen starts trading second-hand software.'],
      ['Growing with our customers', 'Server, CAL and volume licensing become the core of our business.'],
      ['Focus on larger organisations', 'We concentrate on companies and public authorities with large license requirements.'],
      ['Today', 'Specialised in license packages of 200+ licenses for companies and government organisations.'],
    ],
    ctaTitle: 'Planning a license package of 200+ seats?',
    ctaText: 'Browse the shop or ask us for a tailored offer for your organisation.',
    ctaShop: 'Visit the shop',
    ctaContact: 'Contact us',
  },
  de: {
    eyebrow: 'Über uns',
    title1: 'Lizenzpakete ',
    title2: 'für größere Organisationen.',
    text: 'Seit 2008 handeln wir mit gebrauchter Software. Heute sind wir auf Lizenzpakete für Unternehmen und öffentliche Einrichtungen mit mehr als 200 Lizenzen spezialisiert.',
    storyEyebrow: 'Unsere Geschichte',
    storyTitle: 'Handel mit gebrauchter Software seit 2008.',
    story1:
      'Herr Susen handelt seit 2008 mit gebrauchter Software. Seitdem haben wir Organisationen geholfen, Originallizenzen deutlich günstiger als neu zu kaufen – und anderen, nicht mehr benötigte Lizenzen wieder in Budget zu verwandeln.',
    story2:
      'Heute ist Susen Software auf Lizenzpakete für größere Unternehmen und Behörden spezialisiert. Wir arbeiten mit Kunden, die mehr als 200 Lizenzen benötigen, beschaffen Originallizenzen in großen Mengen, dokumentieren die gesamte Eigentumskette und begleiten Sie bei Rollout und Audits.',
    talk: 'Sprechen Sie mit uns',
    stats: [
      ['2008', 'Handel mit gebrauchter Software seit'],
      ['200+', 'Lizenzen pro Kunde'],
      ['B2B', 'Nur Unternehmen & öffentliche Hand'],
      ['100 %', 'Dokumentierte Eigentumskette'],
    ],
    valuesEyebrow: 'Wofür wir stehen',
    valuesTitle: 'Unsere Werte.',
    values: [
      { title: 'Ehrlichkeit zuerst', text: 'Nur originale, nachvollziehbare Lizenzen. Wenn etwas nicht zu Ihnen passt, sagen wir es Ihnen.' },
      { title: 'Klarheit', text: 'Lizenzierung ist verwirrend. Wir erklären sie verständlich – ohne Fachchinesisch.' },
      { title: 'Partnerschaft', text: 'Wir begleiten Sie auch nach dem Kauf – bei Aktivierung, Audits und dem nächsten Upgrade.' },
      { title: 'Nachhaltige IT', text: 'Wiederverwendete Lizenzen halten gute Software länger im Einsatz und Budgets gesünder.' },
    ],
    journeyEyebrow: 'Unser Weg',
    journeyTitle: 'Wie alles begann.',
    timeline: [
      ['2008', 'Herr Susen beginnt mit dem Handel gebrauchter Software.'],
      ['Wachstum mit unseren Kunden', 'Server-, CAL- und Volumenlizenzen werden zum Kern unseres Geschäfts.'],
      ['Fokus auf größere Organisationen', 'Wir konzentrieren uns auf Unternehmen und Behörden mit großem Lizenzbedarf.'],
      ['Heute', 'Spezialisiert auf Lizenzpakete ab 200 Lizenzen für Unternehmen und öffentliche Einrichtungen.'],
    ],
    ctaTitle: 'Sie planen ein Lizenzpaket ab 200 Plätzen?',
    ctaText: 'Stöbern Sie im Shop oder fragen Sie uns nach einem individuellen Angebot für Ihre Organisation.',
    ctaShop: 'Zum Shop',
    ctaContact: 'Kontakt aufnehmen',
  },
}

const mosaicCls = ['mosaic__a', 'mosaic__b', 'mosaic__c', 'mosaic__d']

export default function About() {
  const c = useCopy(copy)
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

      <section className="section">
        <div className="container about-split">
          <Reveal className="about-split__copy">
            <span className="eyebrow">{c.storyEyebrow}</span>
            <h2>{c.storyTitle}</h2>
            <p>{c.story1}</p>
            <p>{c.story2}</p>
            <Link to="/contact" className="btn btn--primary">
              {c.talk} <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Reveal delay={120} className="about-split__card">
            <div className="mosaic">
              {c.stats.map(([value, label], i) => (
                <div key={i} className={mosaicCls[i]}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{c.valuesEyebrow}</span>
            <h2>{c.valuesTitle}</h2>
          </Reveal>
          <div className="values">
            {c.values.map(({ title, text }, i) => {
              const Icon = valueIcons[i]
              return (
                <Reveal key={i} delay={i * 80} className="value">
                  <span className="value__icon">
                    <Icon size={22} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{c.journeyEyebrow}</span>
            <h2>{c.journeyTitle}</h2>
          </Reveal>
          <div className="timeline">
            {c.timeline.map(([t, d], i) => (
              <Reveal key={i} delay={i * 90} className="timeline__item">
                <span className="timeline__dot" />
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container">
        <Reveal className="cta-band">
          <div>
            <h2>{c.ctaTitle}</h2>
            <p>{c.ctaText}</p>
          </div>
          <div className="cta-band__actions">
            <Link to="/shop" className="btn btn--white btn--lg">
              {c.ctaShop}
            </Link>
            <Link to="/contact" className="btn btn--ghost btn--lg">
              {c.ctaContact}
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}

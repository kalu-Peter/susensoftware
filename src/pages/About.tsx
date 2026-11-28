import { Link } from 'react-router'
import { ArrowRight, Handshake, Leaf, Lightbulb, ShieldCheck } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { useCopy } from '../i18n/lang'

const valueIcons = [ShieldCheck, Lightbulb, Handshake, Leaf]

// Timeline entries are placeholder milestones – replace with your company's real history.
const copy = {
  en: {
    eyebrow: 'About Us',
    title1: 'Software that works, ',
    title2: 'people who care.',
    text: 'We are a team of licensing specialists helping businesses and individuals get the software they need – legally, quickly and at a fair price.',
    storyEyebrow: 'Our story',
    storyTitle: 'We started because buying software felt harder than it should.',
    story1:
      'Too many companies were paying full price for licenses they did not need, or worse, buying cheap keys of unknown origin. We knew there was a better way.',
    story2:
      'Susen Software combines fair prices with real expertise. We source genuine licenses, document every step and stand behind every key we sell.',
    talk: 'Talk to us',
    stats: [
      ['5,000+', 'Licenses delivered'],
      ['98%', 'Happy customers'],
      ['< 4h', 'Average delivery'],
      ['7 days', 'Support a week'],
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
      ['The idea', 'Susen Software starts with a simple goal: make genuine software affordable.'],
      ['First customers', 'Small businesses and freelancers trust us with their first licenses.'],
      ['Going B2B', 'We add server and volume licensing for growing companies.'],
      ['Today', 'Thousands of licenses delivered and a team that answers every request personally.'],
    ],
    ctaTitle: 'Ready to save on your next license?',
    ctaText: 'Browse the shop or ask us for a tailored offer.',
    ctaShop: 'Visit the shop',
    ctaContact: 'Contact us',
  },
  de: {
    eyebrow: 'Über uns',
    title1: 'Software, die funktioniert. ',
    title2: 'Menschen, denen es wichtig ist.',
    text: 'Wir sind ein Team aus Lizenzspezialisten und helfen Unternehmen und Privatpersonen, die Software zu bekommen, die sie brauchen – legal, schnell und zu einem fairen Preis.',
    storyEyebrow: 'Unsere Geschichte',
    storyTitle: 'Wir haben angefangen, weil Softwarekauf schwieriger war, als er sein sollte.',
    story1:
      'Zu viele Unternehmen zahlten den vollen Preis für Lizenzen, die sie gar nicht brauchten – oder kauften, schlimmer noch, billige Keys unbekannter Herkunft. Wir wussten: Das geht besser.',
    story2:
      'Susen Software verbindet faire Preise mit echter Expertise. Wir beschaffen Originallizenzen, dokumentieren jeden Schritt und stehen hinter jedem Key, den wir verkaufen.',
    talk: 'Sprechen Sie mit uns',
    stats: [
      ['5.000+', 'Gelieferte Lizenzen'],
      ['98 %', 'Zufriedene Kunden'],
      ['< 4 Std.', 'Durchschnittliche Lieferzeit'],
      ['7 Tage', 'Support pro Woche'],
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
      ['Die Idee', 'Susen Software startet mit einem einfachen Ziel: Original-Software bezahlbar machen.'],
      ['Erste Kunden', 'Kleine Unternehmen und Freiberufler vertrauen uns ihre ersten Lizenzen an.'],
      ['Der Schritt zu B2B', 'Wir ergänzen Server- und Volumenlizenzen für wachsende Unternehmen.'],
      ['Heute', 'Tausende gelieferte Lizenzen und ein Team, das jede Anfrage persönlich beantwortet.'],
    ],
    ctaTitle: 'Bereit, bei Ihrer nächsten Lizenz zu sparen?',
    ctaText: 'Stöbern Sie im Shop oder fragen Sie uns nach einem individuellen Angebot.',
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

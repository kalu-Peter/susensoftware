import { Link } from 'react-router'
import { ArrowRight, Handshake, Leaf, Lightbulb, ShieldCheck } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

const values = [
  { icon: ShieldCheck, title: 'Honesty first', text: 'Only genuine, traceable licenses. If something is not right for you, we say so.' },
  { icon: Lightbulb, title: 'Clarity', text: 'Licensing is confusing. We explain it in plain language, without the jargon.' },
  { icon: Handshake, title: 'Partnership', text: 'We stay with you after the sale – for activation, audits and the next upgrade.' },
  { icon: Leaf, title: 'Sustainable IT', text: 'Reusing licenses keeps good software working longer and budgets healthier.' },
]

// Placeholder milestones – replace with your company's real history.
const timeline = [
  ['The idea', 'Susen Software starts with a simple goal: make genuine software affordable.'],
  ['First customers', 'Small businesses and freelancers trust us with their first licenses.'],
  ['Going B2B', 'We add server, CAL and volume licensing for growing companies.'],
  ['Today', 'Thousands of licenses delivered and a team that answers every request personally.'],
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Software that works, <span className="hl">people who care.</span>
          </>
        }
        text="We are a team of licensing specialists helping businesses and individuals get the software they need – legally, quickly and at a fair price."
      />

      <section className="section">
        <div className="container about-split">
          <Reveal className="about-split__copy">
            <span className="eyebrow">Our story</span>
            <h2>We started because buying software felt harder than it should.</h2>
            <p>
              Too many companies were paying full price for licenses they did not need, or worse, buying cheap keys of
              unknown origin. We knew there was a better way.
            </p>
            <p>
              Susen Software combines fair prices with real expertise. We source genuine licenses, document every step
              and stand behind every key we sell.
            </p>
            <Link to="/contact" className="btn btn--primary">
              Talk to us <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Reveal delay={120} className="about-split__card">
            <div className="mosaic">
              <div className="mosaic__a">
                <strong>5,000+</strong>
                <span>Licenses delivered</span>
              </div>
              <div className="mosaic__b">
                <strong>98%</strong>
                <span>Happy customers</span>
              </div>
              <div className="mosaic__c">
                <strong>&lt; 4h</strong>
                <span>Average delivery</span>
              </div>
              <div className="mosaic__d">
                <strong>7 days</strong>
                <span>Support a week</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">What we stand for</span>
            <h2>Our values.</h2>
          </Reveal>
          <div className="values">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 80} className="value">
                <span className="value__icon">
                  <Icon size={22} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Our journey</span>
            <h2>How we got here.</h2>
          </Reveal>
          <div className="timeline">
            {timeline.map(([t, d], i) => (
              <Reveal key={t} delay={i * 90} className="timeline__item">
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
            <h2>Ready to save on your next license?</h2>
            <p>Browse the shop or ask us for a tailored offer.</p>
          </div>
          <div className="cta-band__actions">
            <Link to="/shop" className="btn btn--white btn--lg">
              Visit the shop
            </Link>
            <Link to="/contact" className="btn btn--ghost btn--lg">
              Contact us
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}

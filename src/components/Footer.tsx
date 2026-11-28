import { Link } from 'react-router'
import { Mail, Phone, ShieldCheck } from 'lucide-react'
import Logo from './Logo'
import { useCopy } from '../i18n/lang'

const YEAR = new Date().getFullYear()

const copy = {
  en: {
    lead: 'Genuine software licenses for businesses and individuals. Fair prices, fast delivery, real people behind every key.',
    genuine: '100% genuine licenses',
    services: 'Services',
    shopLink: 'Shop & Offers',
    guide: 'License Guide',
    about: 'About Us',
    shop: 'Shop',
    touch: 'Get in touch',
    contact: 'Contact us',
    rights: 'All rights reserved.',
    privacy: 'Privacy',
    terms: 'Terms',
    imprint: 'Imprint',
  },
  de: {
    lead: 'Originale Softwarelizenzen für Unternehmen und Privatpersonen. Faire Preise, schnelle Lieferung und echte Menschen hinter jedem Key.',
    genuine: '100 % Originallizenzen',
    services: 'Leistungen',
    shopLink: 'Shop & Angebote',
    guide: 'Lizenz-Ratgeber',
    about: 'Über uns',
    shop: 'Shop',
    touch: 'Kontakt',
    contact: 'Kontakt aufnehmen',
    rights: 'Alle Rechte vorbehalten.',
    privacy: 'Datenschutz',
    terms: 'AGB',
    imprint: 'Impressum',
  },
}

export default function Footer() {
  const c = useCopy(copy)
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo light />
          <p className="footer__lead">{c.lead}</p>
          <span className="pill pill--teal">
            <ShieldCheck size={14} /> {c.genuine}
          </span>
        </div>
        <div>
          <h4>{c.services}</h4>
          <Link to="/shop">{c.shopLink}</Link>
          <Link to="/licenses">{c.guide}</Link>
          <Link to="/about">{c.about}</Link>
        </div>
        <div>
          <h4>{c.shop}</h4>
          <Link to="/shop?cat=office">Microsoft Office</Link>
          <Link to="/shop?cat=windows">Windows</Link>
          <Link to="/shop?cat=server">Server &amp; CALs</Link>
        </div>
        <div>
          <h4>{c.touch}</h4>
          <a href="mailto:info@susensoftware.com">
            <Mail size={15} /> info@susensoftware.com
          </a>
          <a href="tel:+000000000">
            <Phone size={15} /> +00 000 000 000
          </a>
          <Link to="/contact" className="btn btn--orange btn--sm">
            {c.contact}
          </Link>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>
          © {YEAR} Susen Software. {c.rights}
        </span>
        <span>
          <a href="#">{c.privacy}</a> · <a href="#">{c.terms}</a> · <a href="#">{c.imprint}</a>
        </span>
      </div>
    </footer>
  )
}

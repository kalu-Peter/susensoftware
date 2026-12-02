import { Link } from 'react-router'
import { CalendarDays, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import Logo from './Logo'
import { useCopy } from '../i18n/lang'

const YEAR = new Date().getFullYear()

const copy = {
  en: {
    lead: 'Used software since 2008. License packages for companies and public-sector organisations with more than 200 licenses.',
    genuine: '100% genuine licenses',
    services: 'Services',
    shopLink: 'Shop & Offers',
    about: 'About Us',
    shop: 'Shop',
    touch: 'Get in touch',
    contact: 'Contact us',
    days: 'Monday to Thursday',
    rights: 'All rights reserved.',
    privacy: 'Privacy',
    terms: 'Terms',
    imprint: 'Imprint',
  },
  de: {
    lead: 'Gebrauchte Software seit 2008. Lizenzpakete für Unternehmen und öffentliche Einrichtungen mit mehr als 200 Lizenzen.',
    genuine: '100 % Originallizenzen',
    services: 'Leistungen',
    shopLink: 'Shop & Angebote',
    about: 'Über uns',
    shop: 'Shop',
    touch: 'Kontakt',
    contact: 'Kontakt aufnehmen',
    days: 'Montag bis Donnerstag',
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
          <a href="mailto:info@susensoftware.de">
            <Mail size={15} /> info@susensoftware.de
          </a>
          <a href="tel:+4915759532345">
            <Phone size={15} /> +49 157 595 323 45
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Freiheitsstr.+22,+52134+Herzogenrath"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__address"
          >
            <MapPin size={15} />
            <span>
              Freiheitsstr. 22
              <br />
              52134 Herzogenrath
            </span>
          </a>
          <span className="footer__days">
            <CalendarDays size={15} /> {c.days}
          </span>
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

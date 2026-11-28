import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ChevronDown, Menu, X, Store, BookOpen, Users } from 'lucide-react'
import Logo from './Logo'
import LanguageSwitch from './LanguageSwitch'
import { useCopy } from '../i18n/lang'

const copy = {
  en: {
    home: 'Home',
    services: 'Services',
    contact: 'Contact',
    cta: 'Request software',
    homeAria: 'Susen Software home',
    menu: 'Toggle menu',
    items: [
      { label: 'Shop & Offers', desc: 'Genuine licenses, instant delivery' },
      { label: 'License Guide', desc: 'Understand what you are buying' },
      { label: 'About Us', desc: 'Who we are and how we work' },
    ],
  },
  de: {
    home: 'Start',
    services: 'Leistungen',
    contact: 'Kontakt',
    cta: 'Software anfragen',
    homeAria: 'Susen Software Startseite',
    menu: 'Menü öffnen/schließen',
    items: [
      { label: 'Shop & Angebote', desc: 'Originallizenzen, sofortige Lieferung' },
      { label: 'Lizenz-Ratgeber', desc: 'Verstehen, was Sie kaufen' },
      { label: 'Über uns', desc: 'Wer wir sind und wie wir arbeiten' },
    ],
  },
}

const serviceLinks = [
  { to: '/shop', icon: Store },
  { to: '/licenses', icon: BookOpen },
  { to: '/about', icon: Users },
]

export default function Header() {
  const c = useCopy(copy)
  const [scrolled, setScrolled] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [drop, setDrop] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus when the route changes.
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMobile(false)
    setDrop(false)
  }

  const servicesActive = serviceLinks.some((s) => pathname.startsWith(s.to))

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__bar">
        <Link to="/" aria-label={c.homeAria}>
          <Logo />
        </Link>

        <nav className={`nav ${mobile ? 'nav--open' : ''}`}>
          <NavLink to="/" end className="nav__link">
            {c.home}
          </NavLink>
          <div
            className={`nav__group ${drop ? 'is-open' : ''}`}
            onMouseEnter={() => setDrop(true)}
            onMouseLeave={() => setDrop(false)}
          >
            <button
              className={`nav__link ${servicesActive ? 'active' : ''}`}
              onClick={() => setDrop((d) => !d)}
              aria-expanded={drop}
            >
              {c.services} <ChevronDown size={16} />
            </button>
            <div className="dropdown">
              {serviceLinks.map(({ to, icon: Icon }, i) => (
                <NavLink key={to} to={to} className="dropdown__item">
                  <span className="dropdown__icon">
                    <Icon size={18} />
                  </span>
                  <span>
                    <strong>{c.items[i].label}</strong>
                    <small>{c.items[i].desc}</small>
                  </span>
                </NavLink>
              ))}
            </div>
          </div>
          <NavLink to="/contact" className="nav__link">
            {c.contact}
          </NavLink>
          <Link to="/contact?topic=software" className="btn btn--orange nav__cta">
            {c.cta}
          </Link>
        </nav>

        <div className="header__actions">
          <LanguageSwitch />
          <button className="burger" onClick={() => setMobile((m) => !m)} aria-label={c.menu}>
            {mobile ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  )
}

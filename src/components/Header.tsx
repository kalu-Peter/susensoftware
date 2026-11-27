import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ChevronDown, Menu, X, Store, BookOpen, Users } from 'lucide-react'
import Logo from './Logo'

const services = [
  { to: '/shop', label: 'Shop & Offers', desc: 'Genuine licenses, instant delivery', icon: Store },
  { to: '/licenses', label: 'License Guide', desc: 'Understand what you are buying', icon: BookOpen },
  { to: '/about', label: 'About Us', desc: 'Who we are and how we work', icon: Users },
]

export default function Header() {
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

  const servicesActive = services.some((s) => pathname.startsWith(s.to))

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__bar">
        <Link to="/" aria-label="Susen Software home">
          <Logo />
        </Link>

        <nav className={`nav ${mobile ? 'nav--open' : ''}`}>
          <NavLink to="/" end className="nav__link">
            Home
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
              Services <ChevronDown size={16} />
            </button>
            <div className="dropdown">
              {services.map(({ to, label, desc, icon: Icon }) => (
                <NavLink key={to} to={to} className="dropdown__item">
                  <span className="dropdown__icon">
                    <Icon size={18} />
                  </span>
                  <span>
                    <strong>{label}</strong>
                    <small>{desc}</small>
                  </span>
                </NavLink>
              ))}
            </div>
          </div>
          <NavLink to="/contact" className="nav__link">
            Contact
          </NavLink>
          <Link to="/contact?topic=software" className="btn btn--orange nav__cta">
            Request software
          </Link>
        </nav>

        <div className="header__actions">
          <button className="burger" onClick={() => setMobile((m) => !m)} aria-label="Toggle menu">
            {mobile ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  )
}

import { Link } from 'react-router'
import { Mail, Phone, ShieldCheck } from 'lucide-react'
import Logo from './Logo'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo light />
          <p className="footer__lead">
            Genuine software licenses for businesses and individuals. Fair prices, fast delivery, real people behind
            every key.
          </p>
          <span className="pill pill--teal">
            <ShieldCheck size={14} /> 100% genuine licenses
          </span>
        </div>
        <div>
          <h4>Services</h4>
          <Link to="/shop">Shop & Offers</Link>
          <Link to="/licenses">License Guide</Link>
          <Link to="/about">About Us</Link>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/shop?cat=office">Microsoft Office</Link>
          <Link to="/shop?cat=windows">Windows</Link>
          <Link to="/shop?cat=server">Windows Server</Link>
          <Link to="/shop?cat=cal">CALs</Link>
        </div>
        <div>
          <h4>Get in touch</h4>
          <a href="mailto:info@susensoftware.com">
            <Mail size={15} /> info@susensoftware.com
          </a>
          <a href="tel:+000000000">
            <Phone size={15} /> +00 000 000 000
          </a>
          <Link to="/contact" className="btn btn--orange btn--sm">
            Contact us
          </Link>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {YEAR} Susen Software. All rights reserved.</span>
        <span>
          <a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">Imprint</a>
        </span>
      </div>
    </footer>
  )
}

import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Licenses from './pages/Licenses'
import About from './pages/About'
import Contact from './pages/Contact'
import { useCopy } from './i18n/lang'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function NotFound() {
  const c = useCopy({
    en: { title: 'Page not found', back: 'Back to home' },
    de: { title: 'Seite nicht gefunden', back: 'Zur Startseite' },
  })
  return (
    <section className="section container empty" style={{ paddingTop: 180 }}>
      <h1>{c.title}</h1>
      <Link to="/" className="btn btn--primary">
        {c.back}
      </Link>
    </section>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/licenses" element={<Licenses />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

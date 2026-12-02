import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ArrowRight, Search, SlidersHorizontal, Tag, Zap } from 'lucide-react'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import { licenseLabel, useCatalog } from '../data/products'
import type { Category } from '../data/products'
import { useCopy } from '../i18n/lang'

type Sort = 'popular' | 'az' | 'za'

const copy = {
  en: {
    eyebrow: 'Shop & Offers',
    title1: 'Original licenses, ',
    title2: 'ready to activate.',
    text: 'We work exclusively for companies and public-sector organisations. Find the software you need and send us an inquiry and we reply with a personal offer.',
    searchPh: 'Search e.g. “Office 2024” or “Server”',
    searchAria: 'Search products',
    request: 'Request',
    categories: 'Categories',
    all: 'All products',
    offersOnly: 'Offers only',
    helpTitle: 'Can’t find your software?',
    helpText: 'We source many more products. Just tell us what you need.',
    helpCta: 'Send an inquiry',
    count: (n: number): string => (n === 1 ? 'product' : 'products'),
    in: 'in',
    sortAria: 'Sort products',
    sortPopular: 'Most popular',
    sortAz: 'Name: A to Z',
    sortZa: 'Name: Z to A',
    empty: 'No products match your search.',
    reset: 'Reset filters',
    fineprint: 'Prices on request. Click the arrow on any product to send an inquiry.',
  },
  de: {
    eyebrow: 'Shop & Angebote',
    title1: 'Originallizenzen, ',
    title2: 'bereit zur Aktivierung.',
    text: 'Wir arbeiten ausschließlich für Unternehmen und öffentliche Einrichtungen. Finden Sie die passende Software und senden Sie uns eine Anfrage und wir antworten mit einem persönlichen Angebot.',
    searchPh: 'Suche z. B. „Office 2024“ oder „Server“',
    searchAria: 'Produkte durchsuchen',
    request: 'Anfragen',
    categories: 'Kategorien',
    all: 'Alle Produkte',
    offersOnly: 'Nur Angebote',
    helpTitle: 'Ihre Software ist nicht dabei?',
    helpText: 'Wir beschaffen viele weitere Produkte. Sagen Sie uns einfach, was Sie brauchen.',
    helpCta: 'Anfrage senden',
    count: (n: number): string => (n === 1 ? 'Produkt' : 'Produkte'),
    in: 'in',
    sortAria: 'Produkte sortieren',
    sortPopular: 'Beliebteste',
    sortAz: 'Name: A bis Z',
    sortZa: 'Name: Z bis A',
    empty: 'Keine Produkte entsprechen Ihrer Suche.',
    reset: 'Filter zurücksetzen',
    fineprint: 'Preise auf Anfrage. Klicken Sie bei einem Produkt auf den Pfeil, um eine Anfrage zu senden.',
  },
}

export default function Shop() {
  const c = useCopy(copy)
  const { lang, products, categories } = useCatalog()
  const [params, setParams] = useSearchParams()
  const cat = (params.get('cat') as Category | null) ?? null
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<Sort>('popular')
  const [offersOnly, setOffersOnly] = useState(false)

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    const out = products.filter(
      (p) =>
        (!cat || p.category === cat) &&
        (!offersOnly || p.offer) &&
        (!q ||
          `${p.name} ${p.edition} ${p.license} ${licenseLabel(p.license, lang)} ${p.description}`
            .toLowerCase()
            .includes(q)),
    )
    if (sort === 'az') out.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'za') out.sort((a, b) => b.name.localeCompare(a.name))
    if (sort === 'popular') out.sort((a, b) => Number(!!b.popular) - Number(!!a.popular))
    return out
  }, [products, lang, cat, query, sort, offersOnly])

  const setCat = (next: Category | null) => {
    const p = new URLSearchParams(params)
    if (next) p.set('cat', next)
    else p.delete('cat')
    setParams(p, { replace: true })
  }

  const offers = products.filter((p) => p.offer).slice(0, 3)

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
      >
        <div className="search">
          <Search size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={c.searchPh}
            aria-label={c.searchAria}
          />
        </div>
      </PageHero>

      {/* OFFERS STRIP */}
      <section className="container offers">
        {offers.map((p) => (
          <div className="offer" key={p.id}>
            <span className="offer__badge">
              <Tag size={22} />
            </span>
            <div>
              <small>{p.offer}</small>
              <strong>{p.name}</strong>
              <span>{p.edition}</span>
            </div>
            <Link to={`/contact?product=${p.id}`} className="btn btn--orange btn--sm">
              {c.request}
            </Link>
          </div>
        ))}
      </section>

      <section className="section section--shop">
        <div className="container shop">
          <aside className="shop__side">
            <h4>
              <SlidersHorizontal size={16} /> {c.categories}
            </h4>
            <button className={`chip ${!cat ? 'chip--on' : ''}`} onClick={() => setCat(null)}>
              {c.all} <span>{products.length}</span>
            </button>
            {categories.map((k) => (
              <button key={k.id} className={`chip ${cat === k.id ? 'chip--on' : ''}`} onClick={() => setCat(k.id)}>
                {k.label} <span>{products.filter((p) => p.category === k.id).length}</span>
              </button>
            ))}
            <label className="toggle">
              <input type="checkbox" checked={offersOnly} onChange={(e) => setOffersOnly(e.target.checked)} />
              <span className="toggle__ui" /> {c.offersOnly}
            </label>
            <div className="side-help">
              <Zap size={18} />
              <strong>{c.helpTitle}</strong>
              <p>{c.helpText}</p>
              <Link to="/contact?topic=software" className="link-arrow">
                {c.helpCta} <ArrowRight size={14} />
              </Link>
            </div>
          </aside>

          <div>
            <div className="shop__bar">
              <p>
                <strong>{list.length}</strong> {c.count(list.length)}
                {cat && (
                  <>
                    {' '}
                    {c.in} {categories.find((k) => k.id === cat)?.label}
                  </>
                )}
              </p>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label={c.sortAria}>
                <option value="popular">{c.sortPopular}</option>
                <option value="az">{c.sortAz}</option>
                <option value="za">{c.sortZa}</option>
              </select>
            </div>
            {list.length ? (
              <div className="product-grid product-grid--shop">
                {list.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="empty">
                <p>{c.empty}</p>
                <button
                  className="btn btn--primary"
                  onClick={() => {
                    setQuery('')
                    setOffersOnly(false)
                    setCat(null)
                  }}
                >
                  {c.reset}
                </button>
              </div>
            )}
            <p className="fineprint">{c.fineprint}</p>
          </div>
        </div>
      </section>
    </>
  )
}

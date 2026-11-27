import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ArrowRight, Search, SlidersHorizontal, Tag, Zap } from 'lucide-react'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import { categories, products } from '../data/products'
import type { Category } from '../data/products'

type Sort = 'popular' | 'az' | 'za'

export default function Shop() {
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
        (!q || `${p.name} ${p.edition} ${p.license} ${p.description}`.toLowerCase().includes(q)),
    )
    if (sort === 'az') out.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'za') out.sort((a, b) => b.name.localeCompare(a.name))
    if (sort === 'popular') out.sort((a, b) => Number(!!b.popular) - Number(!!a.popular))
    return out
  }, [cat, query, sort, offersOnly])

  const setCat = (c: Category | null) => {
    const next = new URLSearchParams(params)
    if (c) next.set('cat', c)
    else next.delete('cat')
    setParams(next, { replace: true })
  }

  const offers = products.filter((p) => p.offer).slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow="Shop & Offers"
        title={
          <>
            Original licenses, <span className="hl">ready to activate.</span>
          </>
        }
        text="Find the software you need and send us an inquiry – we reply with a personal offer, usually the same day."
      >
        <div className="search">
          <Search size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. “Office 2024” or “Server”"
            aria-label="Search products"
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
              Request
            </Link>
          </div>
        ))}
      </section>

      <section className="section section--shop">
        <div className="container shop">
          <aside className="shop__side">
            <h4>
              <SlidersHorizontal size={16} /> Categories
            </h4>
            <button className={`chip ${!cat ? 'chip--on' : ''}`} onClick={() => setCat(null)}>
              All products <span>{products.length}</span>
            </button>
            {categories.map((c) => (
              <button key={c.id} className={`chip ${cat === c.id ? 'chip--on' : ''}`} onClick={() => setCat(c.id)}>
                {c.label} <span>{products.filter((p) => p.category === c.id).length}</span>
              </button>
            ))}
            <label className="toggle">
              <input type="checkbox" checked={offersOnly} onChange={(e) => setOffersOnly(e.target.checked)} />
              <span className="toggle__ui" /> Offers only
            </label>
            <div className="side-help">
              <Zap size={18} />
              <strong>Can’t find your software?</strong>
              <p>We source many more products. Just tell us what you need.</p>
              <Link to="/contact?topic=software" className="link-arrow">
                Send an inquiry <ArrowRight size={14} />
              </Link>
            </div>
          </aside>

          <div>
            <div className="shop__bar">
              <p>
                <strong>{list.length}</strong> {list.length === 1 ? 'product' : 'products'}
                {cat && <> in {categories.find((c) => c.id === cat)?.label}</>}
              </p>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort products">
                <option value="popular">Most popular</option>
                <option value="az">Name: A – Z</option>
                <option value="za">Name: Z – A</option>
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
                <p>No products match your search.</p>
                <button
                  className="btn btn--primary"
                  onClick={() => {
                    setQuery('')
                    setOffersOnly(false)
                    setCat(null)
                  }}
                >
                  Reset filters
                </button>
              </div>
            )}
            <p className="fineprint">Prices on request. Click the arrow on any product to send an inquiry.</p>
          </div>
        </div>
      </section>
    </>
  )
}

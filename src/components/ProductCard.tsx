import { Link } from 'react-router'
import { ArrowRight, Check, Clock } from 'lucide-react'
import { licenseLabel } from '../data/products'
import type { Product } from '../data/products'
import { useLang } from '../i18n/lang'

const copy = {
  en: {
    bestseller: 'Bestseller',
    from: (n: number) => `From ${n} units`,
    price: 'Price on request',
    request: (name: string) => `Request ${name}`,
    requestTitle: 'Request this software',
  },
  de: {
    bestseller: 'Bestseller',
    from: (n: number) => `Ab ${n} Stück`,
    price: 'Preis auf Anfrage',
    request: (name: string) => `${name} anfragen`,
    requestTitle: 'Diese Software anfragen',
  },
}

/** Expects a product already localized via `useCatalog()`. */
export default function ProductCard({ product }: { product: Product }) {
  const { lang } = useLang()
  const c = copy[lang]
  return (
    <article className="ticket">
      {product.image && (
        <div className="ticket__media">
          <img src={product.image} alt={product.name} loading="lazy" />
        </div>
      )}
      <div className="ticket__top">
        <div className="ticket__tags">
          <span className={`tag tag--${product.license === 'Used / Remarketed' ? 'teal' : 'blue'}`}>
            {licenseLabel(product.license, lang)}
          </span>
          {product.popular && <span className="tag tag--amber">{c.bestseller}</span>}
          {product.offer && <span className="tag tag--orange">{product.offer}</span>}
          {product.minQuantity && <span className="tag tag--amber">{c.from(product.minQuantity)}</span>}
        </div>
        <h3>{product.name}</h3>
        <p className="ticket__edition">{product.edition}</p>
        <ul>
          {product.features.map((f) => (
            <li key={f}>
              <Check size={14} /> {f}
            </li>
          ))}
        </ul>
      </div>
      <div className="ticket__perf" aria-hidden="true" />
      <div className="ticket__bottom">
        <div>
          <strong className="ticket__price">{c.price}</strong>
          <small>
            <Clock size={12} /> {product.delivery}
          </small>
        </div>
        <Link
          to={`/contact?product=${product.id}`}
          className="add-btn"
          aria-label={c.request(product.name)}
          title={c.requestTitle}
        >
          <ArrowRight size={20} />
        </Link>
      </div>
    </article>
  )
}

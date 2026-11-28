import { Link } from 'react-router'
import { ArrowRight, Check, Clock } from 'lucide-react'
import type { Product } from '../data/products'

export default function ProductCard({ product }: { product: Product }) {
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
            {product.license}
          </span>
          {product.popular && <span className="tag tag--amber">Bestseller</span>}
          {product.offer && <span className="tag tag--orange">{product.offer}</span>}
          {product.minQuantity && <span className="tag tag--amber">From {product.minQuantity} units</span>}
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
          <strong className="ticket__price">Price on request</strong>
          <small>
            <Clock size={12} /> {product.delivery}
          </small>
        </div>
        <Link
          to={`/contact?product=${product.id}`}
          className="add-btn"
          aria-label={`Request ${product.name}`}
          title="Request this software"
        >
          <ArrowRight size={20} />
        </Link>
      </div>
    </article>
  )
}

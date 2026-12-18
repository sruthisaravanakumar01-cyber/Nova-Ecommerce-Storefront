import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useState } from 'react'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart()
  const [saved, setSaved] = useState(false)
  return <article className="product-card" style={{ animationDelay: `${index * 45}ms` }}>
    <div className="product-image-wrap">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <img src={product.image} alt={product.title} loading="lazy"/>
      </Link>
      <button className={`save-btn ${saved ? 'saved' : ''}`} onClick={() => setSaved(!saved)} aria-label="Save item">{saved ? '♥' : '♡'}</button>
      <span className="image-tag">NOVA PICK</span>
    </div>
    <div className="product-info">
      <span className="product-category">{product.category}</span>
      <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
      <div className="product-bottom"><strong>${product.price.toFixed(2)}</strong><span className="rating">★ {product.rating?.rate ?? '—'}</span></div>
      <button className="quick-add" onClick={() => addToCart(product)}>Add to bag <span>＋</span></button>
    </div>
  </article>
}
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Loader from '../components/Loader'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { addToCart } = useCart()
  useEffect(() => {
    let active = true
    fetch(`https://fakestoreapi.com/products/${id}`).then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then(data => active && setProduct(data)).catch(() => active && setError('This product could not be found.'))
      .finally(() => active && setLoading(false))
    return () => { active = false }
  }, [id])
  if (loading) return <Loader/>
  if (error || !product) return <div className="message-state page-state"><h3>Oops, item not found.</h3><Link className="primary-btn" to="/">Back to shop ↗</Link></div>
  return <section className="detail-page">
    <div className="breadcrumbs"><Link to="/">Shop</Link><span>/</span><span>{product.category}</span><span>/</span><span>Product details</span></div>
    <div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.title}/><span>THE NOVA EDIT</span></div>
      <div className="detail-copy"><div className="eyebrow dark"><span/> A GOOD FIND</div><p className="detail-category">{product.category}</p><h1>{product.title}</h1>
        <div className="detail-rating"><span>★ {product.rating?.rate}</span> · {product.rating?.count} reviews</div><div className="detail-price">${product.price.toFixed(2)}</div>
        <p className="detail-description">{product.description}</p>
        <button className="primary-btn add-detail" onClick={() => addToCart(product)}>Add to bag <span>＋</span></button>
        <div className="detail-perks"><div>✳ <span>Thoughtful finds</span></div><div>↗ <span>Easy everyday style</span></div><div>♡ <span>A little joy, delivered</span></div></div>
        <Link to="/" className="back-link">← Back to all finds</Link>
      </div></div>
  </section>
}
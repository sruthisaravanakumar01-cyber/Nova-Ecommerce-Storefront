import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, changeQuantity, removeFromCart, total, itemCount } = useCart()
  return <section className="cart-page">
    <div className="eyebrow dark"><span/> YOUR LITTLE COLLECTION</div><h1>Your bag<span>.</span></h1>
    <p className="cart-intro">{itemCount ? `${itemCount} lovely ${itemCount === 1 ? 'find' : 'finds'} in your bag.` : 'A good day starts with a good find.'}</p>
    {!cart.length ? <div className="empty-cart"><div className="empty-bag">♡</div><h2>Your bag is taking a breather.</h2><p>There are plenty of lovely things waiting to be discovered.</p><Link to="/" className="primary-btn">Continue shopping <span>↗</span></Link></div> :
      <div className="cart-layout"><div className="cart-items">{cart.map(item => <article className="cart-item" key={item.id}>
        <Link to={`/product/${item.id}`} className="cart-thumb"><img src={item.image} alt={item.title}/></Link>
        <div className="cart-item-info"><span>{item.category}</span><Link to={`/product/${item.id}`}>{item.title}</Link><strong>${item.price.toFixed(2)}</strong>
          <div className="quantity-control"><button onClick={() => changeQuantity(item.id,-1)} aria-label="Decrease quantity">−</button><b>{item.quantity}</b><button onClick={() => changeQuantity(item.id,1)} aria-label="Increase quantity">＋</button></div>
        </div><div className="cart-item-end"><b>${(item.price*item.quantity).toFixed(2)}</b><button onClick={() => removeFromCart(item.id)}>Remove</button></div>
      </article>)}</div>
      <aside className="order-summary"><div className="eyebrow dark"><span/> THE TOTAL</div><h2>Order summary</h2><div><span>Subtotal</span><b>${total.toFixed(2)}</b></div><div><span>Shipping</span><b className="free">On us</b></div><div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div><button className="primary-btn checkout-btn" onClick={() => alert('This is a demo storefront. Checkout is not connected.')}>Continue to checkout <span>↗</span></button><p>✳ Secure checkout experience (demo)</p></aside></div>}
  </section>
}
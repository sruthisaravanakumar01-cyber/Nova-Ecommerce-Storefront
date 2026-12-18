import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { itemCount } = useCart()
  return <>
    <div className="announcement">A LITTLE SOMETHING FOR EVERY DAY <span>✦</span> FREE SHIPPING ON ORDERS OVER $50</div>
    <header className="navbar">
      <Link to="/" className="brand"><span className="brand-mark">n</span> nova<span className="brand-dot">.</span></Link>
      <nav className="nav-links">
        <NavLink to="/" end>Shop</NavLink><a href="/#why-nova">Our story</a><a href="/#featured">Discover</a>
      </nav>
      <div className="nav-actions">
        <Link to="/cart" className="cart-link" aria-label="Shopping cart">
          <span className="bag-icon">▢</span><span>Bag</span><b>{itemCount}</b>
        </Link>
      </div>
    </header>
  </>
}
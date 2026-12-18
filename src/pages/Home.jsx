import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'

export default function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    Promise.all([
      fetch('https://fakestoreapi.com/products').then(r => { if (!r.ok) throw new Error('Products could not be loaded.'); return r.json() }),
      fetch('https://fakestoreapi.com/products/categories').then(r => r.json())
    ]).then(([items, cats]) => { if (active) { setProducts(items); setCategories(cats) } })
      .catch(() => active && setError('We could not reach the store right now. Please check your connection and try again.'))
      .finally(() => active && setLoading(false))
    return () => { active = false }
  }, [])
  const visibleProducts = useMemo(() => {
    let result = products.filter(p => (category === 'all' || p.category === category) && p.title.toLowerCase().includes(search.toLowerCase()))
    if (sort === 'low') result = [...result].sort((a,b) => a.price-b.price)
    if (sort === 'high') result = [...result].sort((a,b) => b.price-a.price)
    return result
  }, [products, category, search, sort])

  return <div className="home-page">
    <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><span/> THE EVERYDAY EDIT — VOL. 01</div>
        <h1>Find your<br/><em>everyday</em><br/>favourite.</h1>
        <p>Little upgrades. Lovely essentials. Things that make the ordinary feel a little more special.</p>
        <a href="#featured" className="primary-btn">Explore the collection <span>↗</span></a>
        <div className="hero-note"><span className="note-line"/> CURATED FINDS, JUST FOR YOU</div>
      </div>
      <div className="hero-art">
        <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        <div className="hero-sun">✳</div>
        <div className="hero-image-card"><img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85" alt="Minimal curated lifestyle objects"/></div>
        <div className="floating-note"><span>01 / 04</span><b>Everyday<br/>essentials</b><i>✦</i></div>
        <div className="vertical-label">OBJECTS WITH A LITTLE MORE SOUL</div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><span>↓</span><span>01 — 04</span></div>
    </section>
    <section className="ticker"><div>GOOD DESIGN, GOOD MOOD <span>✳</span> YOUR NEW FAVOURITE THING <span>✳</span> THE LITTLE JOYS MATTER <span>✳</span> GOOD DESIGN, GOOD MOOD <span>✳</span></div></section>
    <section className="collection-section" id="featured">
      <div className="section-heading"><div><div className="eyebrow dark"><span/> THE NOVA COLLECTION</div><h2>Shop the <em>good stuff.</em></h2></div><p>Considered pieces for wherever<br/>your day takes you.</p></div>
      <div className="shop-toolbar">
        <div className="category-pills"><button className={category === 'all' ? 'active' : ''} onClick={() => setCategory('all')}>Everything</button>
          {categories.map(cat => <button key={cat} className={category === cat ? 'active' : ''} onClick={() => setCategory(cat)}>{cat}</button>)}</div>
        <div className="shop-controls"><label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Find something..."/></label>
          <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
      </div>
      {loading ? <Loader/> : error ? <div className="message-state"><span>☁</span><h3>One little hiccup.</h3><p>{error}</p><button className="primary-btn" onClick={() => location.reload()}>Try again ↗</button></div> :
        visibleProducts.length ? <div className="product-grid">{visibleProducts.map((p,i) => <ProductCard key={p.id} product={p} index={i}/>)}</div> :
        <div className="message-state"><span>⌕</span><h3>No matches just yet.</h3><p>Try another search or category.</p><button className="text-btn" onClick={() => {setSearch('');setCategory('all')}}>Clear filters ↗</button></div>}
      <div className="collection-foot"><span>SHOWING {visibleProducts.length} OF {products.length} FINDS</span><span>MADE FOR THE EVERYDAY <b>✳</b></span></div>
    </section>
    <section className="manifesto"><div className="manifesto-symbol">✳</div><div className="eyebrow"><span/> A NOTE FROM NOVA</div><h2>It's the little things<br/>that make a <em>day.</em></h2><p>We believe your everyday deserves a little extra thought. Explore pieces that bring joy, spark curiosity and make daily rituals feel special.</p><Link to="/" className="light-link">A little more about us ↗</Link></section>
  </div>
}
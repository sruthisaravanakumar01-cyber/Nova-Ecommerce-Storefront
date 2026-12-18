import { Link } from 'react-router-dom'
export default function Footer() {
  return <footer className="footer" id="why-nova">
    <div><Link to="/" className="brand footer-brand"><span className="brand-mark">n</span> nova<span className="brand-dot">.</span></Link><p>Good things for the everyday.<br/>A thoughtful little corner of the internet.</p></div>
    <div className="footer-right"><span>MADE FOR YOUR EVERYDAY</span><small>© 2026 NOVA STORE · DEMO PROJECT</small></div>
  </footer>
}
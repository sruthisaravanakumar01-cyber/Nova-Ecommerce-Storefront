import { Link } from 'react-router-dom'
export default function NotFound() {
  return <div className="message-state page-state"><div className="not-found-number">404</div><h2>Looks like this page wandered off.</h2><p>Let's get you back to the good stuff.</p><Link to="/" className="primary-btn">Back to Nova <span>↗</span></Link></div>
}
import { HexFrame, Button } from '../components';
import { useLinkTo, useTitle } from '../lib/nav.js';

export default function NotFound() {
  useTitle('Page not found');
  const linkTo = useLinkTo();
  return (
    <div className="notfound">
      <HexFrame size={120} tone="soft"><span style={{ font: '800 32px var(--font-heading)', color: 'var(--brand-charcoal)' }}>404</span></HexFrame>
      <h1 style={{ fontSize: 32 }}>We couldn’t find that page</h1>
      <p style={{ color: 'var(--text-secondary)' }}>It may have moved, or the link may be wrong.</p>
      <div style={{ display: 'flex', gap: 12 }}>
        <Button href="/" onClick={linkTo('/')}>Go home</Button>
        <Button variant="secondary" href="/products" onClick={linkTo('/products')}>See products</Button>
      </div>
    </div>
  );
}

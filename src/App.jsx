import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { SiteHeader, SiteFooter } from './components';
import { LOGO_BASE } from './data/products.js';
import { NAV, activeNav } from './lib/nav.js';

const CART_KEY = 'pola:cart';

function loadCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; }
}

// Scroll to the top on page change, or to the #section in the URL.
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    // Images above the target can still be loading and push it down, so jump now
    // and once more after they settle.
    const jump = () => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant', block: 'start' });
    jump();
    const timers = [150, 600].map((ms) => setTimeout(jump, ms));
    return () => timers.forEach(clearTimeout);
  }, [pathname, hash]);
}

export default function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [cart, setCart] = useState(loadCart);
  useScrollOnNavigate();

  useEffect(() => { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }, [cart]);
  const addToCart = (id) => setCart((c) => [...c, id]);

  return (
    <>
      <div className="site-header">
        <SiteHeader
          active={activeNav(pathname)}
          onNavigate={(item) => navigate(NAV[item] || '/')}
          assetBase={LOGO_BASE}
          cartCount={cart.length}
          onCta={() => navigate('/products')}
        />
      </div>
      <main>
        <Outlet context={{ cart, addToCart }} />
      </main>
      <div className="site-footer">
        <SiteFooter assetBase={LOGO_BASE} />
      </div>
    </>
  );
}

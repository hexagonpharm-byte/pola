import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Header nav label -> URL. Innovation / Quality / Contact have no pages of their own yet
// (not defined in the source site), so they jump to the matching section.
export const NAV = {
  Home: '/',
  About: '/about',
  Products: '/products',
  Innovation: '/#innovation',
  Quality: '/about#values',
  Contact: '/about#contact',
};

export function activeNav(pathname) {
  if (pathname.startsWith('/products')) return 'Products';
  if (pathname.startsWith('/about')) return 'About';
  return 'Home';
}

// The design system cards render <a href> with an onClick. Keep the real href (so
// links open in new tabs and are crawlable) but route in-app on a plain click.
export function useLinkTo() {
  const navigate = useNavigate();
  return (to) => (e) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
    e?.preventDefault();
    navigate(to);
  };
}

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Hexagon Pharm` : 'Hexagon Pharm — Dedicated for innovations for life';
  }, [title]);
}

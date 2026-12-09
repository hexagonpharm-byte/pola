import { SectionHeader, HexFrame, CTABanner, Logo } from '../components';
import { LOGO_BASE } from '../data/products.js';
import { useTitle } from '../lib/nav.js';

const VALUES = [
  ['Quality', 'Delivering what we promise and exceeding expectations.'],
  ['Innovation', 'Nanotechnology applied to bee-derived ingredients.'],
  ['Education', 'Clear, honest information about every product.'],
  ['Sustainability', 'Natural sources, responsibly used.'],
];

export default function About() {
  useTitle('About us');
  return (
    <div className="page page--about">
      <section className="split split--about">
        <div style={{ display: 'grid', gap: 20 }}>
          <SectionHeader eyebrow="About us" title="Combining nature and advanced technology" />
          <p style={{ fontSize: 17 }}>We are an entrepreneurial nutraceutical company focusing on innovation, simplicity and efficiency at all levels of the value chain in order to deliver cost-efficient products.</p>
          <p style={{ fontSize: 17 }}>We are committed to providing natural, bee-derived solutions to promote health and vitality. From research to relief, we bring you the healing power of nature.</p>
        </div>
        <div style={{ display: 'grid', placeItems: 'center' }}>
          <HexFrame size={320} tone="soft"><Logo height={210} assetBase={LOGO_BASE} /></HexFrame>
        </div>
      </section>

      <section id="values" style={{ display: 'grid', gap: 28 }}>
        <SectionHeader eyebrow="Our values" title="What guides us" />
        <div className="grid-4">
          {VALUES.map(([t, d]) => (
            <div key={t} style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-card)', padding: 24, display: 'grid', gap: 12, alignContent: 'start' }}>
              <span style={{ width: 32, height: 28, clipPath: 'var(--hex-clip)', background: 'var(--brand-amber)' }} />
              <h4 style={{ fontSize: 19 }}>{t}</h4>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <div id="contact" className="cta">
        <CTABanner tone="light" title="Association Land, Unit 13, Plot 21, Ismailia, Egypt"
          description="+201064103537 · Info@hexagonpharm.com">
          <a href="mailto:Info@hexagonpharm.com" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 52, padding: '16px 28px', borderRadius: 'var(--radius-control)', background: 'var(--accent)', color: 'var(--on-accent)', fontWeight: 600, textDecoration: 'none' }}>Contact us</a>
        </CTABanner>
      </div>
    </div>
  );
}

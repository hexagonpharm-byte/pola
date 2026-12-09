import { Link, useOutletContext, useParams } from 'react-router-dom';
import {
  ProductGallery, Badge, Button, BenefitList, IngredientPanel, FAQ, DownloadPanel, SectionHeader,
} from '../components';
import { PRODUCTS, FAQS, FAMILY_TONE } from '../data/products.js';
import { useLinkTo, useTitle } from '../lib/nav.js';
import NotFound from './NotFound.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useOutletContext();
  const linkTo = useLinkTo();
  const p = PRODUCTS.find((x) => x.id === id);
  useTitle(p?.name || 'Product not found');
  if (!p) return <NotFound />;

  const soon = p.status === 'coming-soon';
  return (
    <div className="page page--detail">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/products">Products</Link> / <Link to={`/products?family=${encodeURIComponent(p.family)}`}>{p.family}</Link> /{' '}
        <span style={{ color: 'var(--text-primary)' }}>{p.name}</span>
      </nav>

      <section className="split--detail" style={{ display: 'grid' }}>
        <ProductGallery key={p.id} images={p.gallery || (p.image ? [p.image] : [])} alt={p.name} />
        <div style={{ display: 'grid', gap: 18, justifyItems: 'start' }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <Badge tone={FAMILY_TONE[p.family] || 'bacillus'}>{p.family}</Badge>
            {p.status && <Badge tone={p.status} />}
          </div>
          <h1 style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-.02em' }}>{p.name}</h1>
          <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{[p.form, p.packSize].filter(Boolean).join(' · ')}</div>
          <p style={{ fontSize: 17 }}>{p.desc}</p>
          {p.benefits.length > 0 && <BenefitList items={p.benefits} />}
          {p.usage && <p style={{ fontSize: 14 }}><b>Direction of use:</b> {p.usage}</p>}
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 8, flexWrap: 'wrap' }}>
            {p.price && <span style={{ font: '800 24px var(--font-heading)', color: 'var(--text-primary)', marginRight: 8 }}>{p.price}</span>}
            <Button variant="accent" size="lg" disabled={soon} onClick={() => addToCart(p.id)}>{soon ? 'Coming soon' : 'Add to cart'}</Button>
            <Button variant="secondary" size="lg" href="/about#contact" onClick={linkTo('/about#contact')}>Find a pharmacy</Button>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', borderTop: '1px solid var(--border-subtle)', paddingTop: 14 }}>
            {p.family === 'NanoBee'
              ? 'Consult a healthcare provider before use. Not suitable for people allergic to bee products.'
              : 'Dietary supplement. Consult a healthcare provider before use. Keep out of reach of children.'}
          </p>
        </div>
      </section>

      <section className="split--compose" style={{ display: 'grid' }}>
        <div style={{ display: 'grid', gap: 20 }}>
          <SectionHeader title="Composition" />
          {p.ingredients.length
            ? <IngredientPanel ingredients={p.ingredients} note="Amounts shown only where confirmed on the approved label." />
            : <div className="empty">Composition pending approved label data.</div>}
        </div>
        <DownloadPanel description="For pharmacists and healthcare professionals."
          files={[{ name: 'Patient information leaflet', size: 'Coming soon' }, { name: 'Product specification sheet', size: 'Coming soon' }]} />
      </section>

      <section style={{ display: 'grid', gap: 20, maxWidth: 760 }}>
        <SectionHeader title="FAQs" />
        <FAQ items={FAQS.slice(0, 2)} />
      </section>
    </div>
  );
}

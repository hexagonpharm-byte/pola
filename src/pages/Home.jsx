import { useState } from 'react';
import {
  ProductHero, SectionHeader, ProductCard, ProductFamilyCard, FAQ, CTABanner, Button, Input,
} from '../components';
import { PRODUCTS, FAQS, IMG, productPath } from '../data/products.js';
import { useLinkTo, useTitle } from '../lib/nav.js';
import { supabase } from '../lib/supabase.js';

const NANO = [
  ['Medicine that targets the problem', 'Delivers active ingredients where the body needs them.'],
  ['Better absorption = better results', 'Nano formulations dissolve better, so your body gets the full benefit.'],
  ['Supercharging skin care', 'Helps vitamins and moisturizers penetrate deeper into the skin.'],
  ['Faster wound healing', 'Tiny scaffolds help the body rebuild damaged tissue.'],
];

const FAMILIES = [
  { family: 'nanobee', name: 'NanoBee', description: 'Bee venom and royal jelly, in tablets, ointment and spray.', count: 4, image: IMG, to: '/products?family=NanoBee' },
  { family: 'bacillus', name: 'Nano Bacillus', description: 'Drops and chewable tablets.', count: 2, to: '/products?family=Nano%20Bacillus' },
  { family: 'nanochest', name: 'NanoChest', description: 'Syrup.', count: 1, to: '/products?family=NanoChest' },
  { family: 'nanovita', name: 'NanoVita', description: 'Vitamin water in five flavors.', to: '/products' },
  { family: 'gutis', name: 'Nano Gutis', description: 'Chewable tablets for gut comfort. Orange flavor.', count: 1, image: '/assets/products/nano-gutis-box.jpeg', to: productPath('nano-gutis') },
  { family: 'jaguar', name: 'Black Jaguar', description: 'Natural energy supplement for men.', count: 1, image: '/assets/products/black-jaguar-box.png', to: productPath('black-jaguar') },
];

function Subscribe() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | done

  const submit = async (e) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value) || value.length > 254) { setError('Enter a valid email address'); return; }
    if (!supabase) { setError('Signup is unavailable right now. Please try again later.'); return; }
    setError('');
    setStatus('sending');
    // Insert only: visitors can't read the list, so don't ask for the row back.
    const { error: dbError } = await supabase.from('subscribers').insert({ email: value, source: 'website' });
    // 23505 = this address is already on the list, which is fine.
    if (dbError && dbError.code !== '23505') {
      setStatus('idle');
      setError('Something went wrong. Please try again.');
      return;
    }
    setStatus('done');
  };

  if (status === 'done') return <p className="subscribe-msg">Thanks, you’re on the list.</p>;
  return (
    <form className="subscribe" onSubmit={submit} noValidate>
      <Input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} error={error} disabled={status === 'sending'} style={{ width: 240 }} />
      <Button variant="accent" disabled={status === 'sending'}>{status === 'sending' ? 'Subscribing…' : 'Subscribe'}</Button>
    </form>
  );
}

export default function Home() {
  useTitle();
  const linkTo = useLinkTo();
  const featured = PRODUCTS.slice(0, 4);
  return (
    <div className="page page--home">
      <div className="hero">
        <ProductHero
          tone="dark" eyebrow="Hexagon Pharm" title="Dedicated for innovations for life"
          description="Delivering what we promise and exceeding expectations. Our support team is available 24/7 to resolve any product issues."
          image={IMG} primaryCta="Shop now" secondaryCta="About us"
          onPrimary={linkTo('/products')} onSecondary={linkTo('/about')}
        />
      </div>

      <section className="split">
        <SectionHeader eyebrow="Who we are" title="Nature and advanced technology, working together" />
        <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
          <p style={{ fontSize: 17 }}>We are an entrepreneurial nutraceutical company focusing on innovation, simplicity and efficiency at all levels of the value chain in order to deliver cost-efficient products.</p>
          <Button variant="secondary" href="/about" onClick={linkTo('/about')}>Know more →</Button>
        </div>
      </section>

      <section style={{ display: 'grid', gap: 28 }}>
        <SectionHeader eyebrow="Our products" title="Featured products"
          action={<Button variant="secondary" href="/products" onClick={linkTo('/products')}>All products</Button>} />
        <div className="grid-4">
          {featured.map((p) => <ProductCard key={p.id} {...p} href={productPath(p.id)} onClick={linkTo(productPath(p.id))} />)}
        </div>
      </section>

      <section id="innovation" className="panel">
        <SectionHeader eyebrow="Innovation" title="Nanotechnology: transforming modern medicine"
          description="By using materials 100,000 times smaller than a strand of hair, scientists can design medicines that are smarter, faster and more effective." />
        <div className="nano-grid">
          {NANO.map(([t, d], i) => (
            <div key={t} style={{ display: 'grid', gap: 8, alignContent: 'start' }}>
              <span style={{ width: 40, height: 35, clipPath: 'var(--hex-clip)', background: i === 1 ? 'var(--brand-amber)' : 'var(--amber-100)', display: 'grid', placeItems: 'center', font: '700 14px var(--font-heading)', color: 'var(--brand-charcoal)' }}>{i + 1}</span>
              <h4 style={{ fontSize: 17 }}>{t}</h4>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ display: 'grid', gap: 28 }}>
        <SectionHeader eyebrow="Product families" title="One parent brand, six families" />
        <div className="grid-2">
          {FAMILIES.map(({ to, ...f }) => <ProductFamilyCard key={f.name} {...f} href={to} onClick={linkTo(to)} />)}
        </div>
      </section>

      <section className="split split--wide">
        <SectionHeader eyebrow="FAQ" title="Questions about bee-derived products"
          description="Doctors recommend our bee venom products, utilizing advanced nanotechnology for better absorption of active ingredients." />
        <FAQ items={FAQS} />
      </section>

      <div className="cta">
        <CTABanner title="Get notified with the offers and latest innovations" description="It’s free and not spammy.">
          <Subscribe />
        </CTABanner>
      </div>
    </div>
  );
}

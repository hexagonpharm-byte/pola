import { useSearchParams } from 'react-router-dom';
import { SectionHeader, ProductCard } from '../components';
import { PRODUCTS, productPath } from '../data/products.js';
import { useLinkTo, useTitle } from '../lib/nav.js';

const FAMILIES = ['All', 'NanoBee', 'Nano Bacillus', 'NanoChest', 'Nano Gutis', 'Black Jaguar'];

export default function Products() {
  useTitle('Products');
  const linkTo = useLinkTo();
  const [params, setParams] = useSearchParams();
  const family = FAMILIES.includes(params.get('family')) ? params.get('family') : 'All';
  const list = PRODUCTS.filter((p) => family === 'All' || p.family === family);
  const choose = (f) => setParams(f === 'All' ? {} : { family: f }, { replace: true });

  return (
    <div className="page page--shop">
      <SectionHeader eyebrow="Shop" title="Product portfolio" description="Every product carries the Hexagon Pharm endorsement." />
      <div className="filters" role="group" aria-label="Filter by product family">
        {FAMILIES.map((f) => (
          <button key={f} type="button" className="chip" aria-pressed={family === f} onClick={() => choose(f)}>{f}</button>
        ))}
      </div>
      <div className="grid-4">
        {list.map((p) => <ProductCard key={p.id} {...p} href={productPath(p.id)} onClick={linkTo(productPath(p.id))} />)}
      </div>
    </div>
  );
}

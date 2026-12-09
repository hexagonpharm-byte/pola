/**
 * Product tile for portfolio grids. Must use approved photography, exact product name, dosage form and pack size.
 * @startingPoint section="Product" subtitle="Portfolio product tiles" viewport="700x420"
 */
export interface ProductCardProps{
  image?:string;
  /** Exact approved product name */
  name:string;
  /** Product family label, e.g. 'NanoBee' */
  family?:string;
  /** Dosage form, e.g. 'Enteric coated tablets' */
  form?:string;
  packSize?:string;
  /** Pre-formatted, e.g. 'EGP 99.00' */
  price?:string;
  status?:'available'|'coming-soon'|'discontinued';
  href?:string;
  onClick?:(e:any)=>void;
  ctaLabel?:string;
}
export declare function ProductCard(props:ProductCardProps):JSX.Element;
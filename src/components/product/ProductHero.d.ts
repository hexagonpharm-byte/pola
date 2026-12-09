/**
 * Split hero for product and family pages: copy + CTAs left, pack shot on a soft hexagon right.
 * @startingPoint section="Product" subtitle="Product hero with pack shot" viewport="1100x480"
 */
export interface ProductHeroProps{
  eyebrow?:string;title:string;description?:string;image?:string;
  status?:'available'|'coming-soon'|'discontinued';
  primaryCta?:string;secondaryCta?:string;
  onPrimary?:()=>void;onSecondary?:()=>void;
  tone?:'light'|'dark';
}
export declare function ProductHero(props:ProductHeroProps):JSX.Element;
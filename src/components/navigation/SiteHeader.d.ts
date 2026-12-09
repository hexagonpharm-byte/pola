/**
 * Sticky corporate site header: logo, centered pill nav, language switch, shop button with cart count.
 * @startingPoint section="Navigation" subtitle="Corporate site header" viewport="1200x90"
 */
export interface SiteHeaderProps{
  items?:string[];active?:string;onNavigate?:(item:string)=>void;
  /** Folder containing logo PNGs, relative to the page */
  assetBase?:string;
  cartCount?:number;lang?:'EN'|'AR';onLang?:()=>void;onCta?:()=>void;ctaLabel?:string;
}
export declare function SiteHeader(props:SiteHeaderProps):JSX.Element;
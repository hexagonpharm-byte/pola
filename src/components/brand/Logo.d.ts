/**
 * The official Hexagon Pharm logo (supplied raster master). Never redraw, recolor, invert or add effects.
 */
export interface LogoProps{
  /** full = stacked mark + wordmark; symbol = bee/hexagon only; wordmark = lettering only */
  variant?:'full'|'symbol'|'wordmark';
  height?:number;
  /** Path to the folder holding the logo PNGs, relative to the page. Default 'assets/logo/' */
  assetBase?:string;
  alt?:string;
  style?:React.CSSProperties;
}
export declare function Logo(props:LogoProps):JSX.Element;
/** Corporate footer: logo on white tile, brand line, product / company / contact columns. */
export interface SiteFooterProps{
  assetBase?:string;
  columns?:{title:string;links:string[]}[];
}
export declare function SiteFooter(props:SiteFooterProps):JSX.Element;
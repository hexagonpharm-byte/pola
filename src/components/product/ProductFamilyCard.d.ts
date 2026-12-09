/** Large tinted tile linking to a product-family landing page (NanoBee, Nano Bacillus, NanoChest, NanoVita, Nano Gutis, Black Jaguar). */
export interface ProductFamilyCardProps{
  family?:'nanobee'|'bacillus'|'nanochest'|'nanovita'|'gutis'|'jaguar';
  name:string;
  description?:string;
  count?:number;
  image?:string;
  href?:string;
  onClick?:(e:any)=>void;
}
export declare function ProductFamilyCard(props:ProductFamilyCardProps):JSX.Element;
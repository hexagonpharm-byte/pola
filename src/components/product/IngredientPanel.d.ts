/** Composition table for product detail pages. Never invent amounts — leave amount empty if unverified. */
export interface IngredientPanelProps{
  title?:string;
  ingredients:{name:string;role?:string;amount?:string}[];
  note?:string;
}
export declare function IngredientPanel(props:IngredientPanelProps):JSX.Element;
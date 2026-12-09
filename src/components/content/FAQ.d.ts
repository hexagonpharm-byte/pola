import * as React from 'react';
/** Single-open accordion for product and safety questions. */
export interface FAQProps{
  items:{q:string;a:React.ReactNode}[];
  /** Index open on mount; -1 for none */
  defaultOpen?:number;
}
export declare function FAQ(props:FAQProps):JSX.Element;
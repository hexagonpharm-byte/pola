import * as React from 'react';
/** Bullet list with small amber hexagon markers. Approved label claims only. */
export interface BenefitListProps{
  items:React.ReactNode[];
  columns?:number;
  tone?:'light'|'dark';
}
export declare function BenefitList(props:BenefitListProps):JSX.Element;
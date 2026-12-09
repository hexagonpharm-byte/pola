import * as React from 'react';
/** Eyebrow (with hexagon marker) + heading + optional lede and right-side action. */
export interface SectionHeaderProps{
  eyebrow?:string;title:string;description?:string;
  align?:'left'|'center';tone?:'light'|'dark';
  action?:React.ReactNode;
}
export declare function SectionHeader(props:SectionHeaderProps):JSX.Element;
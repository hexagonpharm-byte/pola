import * as React from 'react';
/**
 * Primary action control. Charcoal primary; amber accent reserved for the single key CTA per view.
 * @startingPoint section="Core" subtitle="Brand buttons in every variant" viewport="700x260"
 */
export interface ButtonProps{
  /** primary = charcoal, accent = Bee Amber, secondary = outlined white, ghost = text, inverse = for dark surfaces */
  variant?:'primary'|'accent'|'secondary'|'ghost'|'inverse';
  size?:'sm'|'md'|'lg';
  disabled?:boolean;
  fullWidth?:boolean;
  iconLeft?:React.ReactNode;
  iconRight?:React.ReactNode;
  /** Renders an <a> when set */
  href?:string;
  onClick?:(e:React.MouseEvent)=>void;
  children?:React.ReactNode;
  style?:React.CSSProperties;
}
export declare function Button(props:ButtonProps):JSX.Element;
import * as React from 'react';
/** Hexagon-shaped frame for product shots, icons or numbers. Use sparingly — a framing device, never wallpaper. */
export interface HexFrameProps{
  size?:number;
  tone?:'outline'|'amber'|'charcoal'|'soft'|'white';
  orientation?:'flat'|'pointy';
  children?:React.ReactNode;
  style?:React.CSSProperties;
}
export declare function HexFrame(props:HexFrameProps):JSX.Element;
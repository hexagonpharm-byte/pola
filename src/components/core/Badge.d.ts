import * as React from 'react';
/** Status / family label pill. Status tones only when status is verified by the company. */
export interface BadgeProps{
  /** available | coming-soon | discontinued are status tones with a dot; family tones tint by product family */
  tone?:'available'|'coming-soon'|'discontinued'|'neutral'|'dark'|'nanobee'|'bacillus'|'nanochest'|'gutis'|'jaguar';
  /** Defaults to the status label for status tones */
  children?:React.ReactNode;
  style?:React.CSSProperties;
}
export declare function Badge(props:BadgeProps):JSX.Element;
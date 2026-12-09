import * as React from 'react';
/** Full-width call-to-action band (charcoal or pale amber) with a ghosted hexagon. */
export interface CTABannerProps{
  title:string;description?:string;ctaLabel?:string;onCta?:()=>void;
  /** Replaces the default button, e.g. a newsletter form */
  children?:React.ReactNode;
  tone?:'dark'|'light';
}
export declare function CTABanner(props:CTABannerProps):JSX.Element;
import * as React from 'react';
/** Text field with label, hint and error. Amber focus ring. */
export interface InputProps{
  label?:string;placeholder?:string;value?:string;defaultValue?:string;
  onChange?:(e:React.ChangeEvent<HTMLInputElement>)=>void;
  type?:string;hint?:string;error?:string;disabled?:boolean;
  /** 'rtl' for Arabic forms */
  dir?:'ltr'|'rtl';
  style?:React.CSSProperties;
}
export declare function Input(props:InputProps):JSX.Element;
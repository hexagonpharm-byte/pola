/** Downloadable leaflets / SmPC / spec sheets for healthcare professionals. */
export interface DownloadPanelProps{
  title?:string;description?:string;
  files:{name:string;type?:string;size?:string;href?:string}[];
}
export declare function DownloadPanel(props:DownloadPanelProps):JSX.Element;
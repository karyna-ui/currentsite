export enum ButtonType {
  PRIMARY = "primary",
  SECONDARY = "secondary",
  PURPLE = "purple",
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export type Blok = {
  _uid: string;
  component: string;
  [key: string]: any;
};

export interface StoryblokAsset {
  id: number
  alt?: string
  name: string
  focus?: string
  title?: string
  filename: string
  copyright?: string
  fieldtype: 'asset'
}
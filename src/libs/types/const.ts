export enum ButtonType {
  PRIMARY = "primary",
  SECONDARY = "secondary",
  GRAY = "gray",
  PURPLE = "purple",
  TINY_PURPLE = "tiny-purple",
  TINY_BLACK = "tiny-black",
  WHITE = 'white'
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export type Blok = {
  _uid: string;
  component: string;
  [key: string]: any;
};

export interface StoryblokAsset {
  id: number;
  alt?: string;
  name: string;
  focus?: string;
  title?: string;
  filename: string;
  copyright?: string;
  fieldtype: "asset";
}

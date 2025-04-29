export enum ButtonType {
  PRIMARY = "primary",
  SECONDARY = "secondary",
  PURPLE = "purple",
}

export type Blok = {
  _uid: string;
  component: string;
  [key: string]: any;
};
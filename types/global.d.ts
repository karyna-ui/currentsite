declare module "*.glsl" {
  const content: string;
  export default content;
}

declare module "mic-recorder-to-mp3";

// Google Tag Manager dataLayer
interface Window {
  dataLayer: Array<Record<string, unknown>>;
}

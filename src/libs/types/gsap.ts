import { CustomEase, RoughEase } from "gsap/all";

export const TDuration = {
  FAST: 0.1,
  SHORT: 0.2,
  MEDIUM: 0.4,
  LONG: 0.6,
  DEFAULT: 1,
  SCROLL_INDICATOR: 1.2,
};

export const TEase = {
  IN_OUT: CustomEase.create(
    "text",
    "M0,0 C0.2,0 0.402,0.04 0.483,0.185 0.618,0.429 0.443,1 1,1 "
  ),
  IN: "power2.in",
  OUT: "power2.out",
  ROUGH: RoughEase.config({
    strength: 3,
    points: 10,
    template: "strong.inOut",
    taper: "both",
    randomize: false,
    clamp: true,
  }),
  ROUGH_FAST: RoughEase.config({
    strength: 2,
    points: 20,
    template: "power2.out",
    taper: "none",
    randomize: false,
    clamp: true,
  }),
};

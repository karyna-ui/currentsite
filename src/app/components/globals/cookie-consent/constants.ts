export type ConsentCategories = {
  preferences: boolean;
  statistics: boolean;
  marketing: boolean;
};

export type ConsentCategoryKey = keyof ConsentCategories;

export const REOPEN_PREFERENCES_EVENT = "hyperbolic:open-cookie-preferences";

export const ALL_GRANTED: ConsentCategories = {
  preferences: true,
  statistics: true,
  marketing: true,
};

export const ALL_DENIED: ConsentCategories = {
  preferences: false,
  statistics: false,
  marketing: false,
};

export const PRIVACY_HREF = "/privacy";

export const TOGGLEABLE_CATEGORIES: {
  key: ConsentCategoryKey;
  label: string;
  description: string;
}[] = [
  {
    key: "preferences",
    label: "Preferences",
    description:
      "Remember choices you make, such as language or region, to give you a more personal experience.",
  },
  {
    key: "statistics",
    label: "Statistics",
    description:
      "Help us understand how visitors interact with the site by collecting information anonymously.",
  },
  {
    key: "marketing",
    label: "Marketing",
    description:
      "Used to deliver relevant advertising and to measure the performance of our campaigns.",
  },
];

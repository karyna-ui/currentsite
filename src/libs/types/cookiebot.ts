export type CookiebotConsent = {
  necessary: boolean;
  preferences: boolean;
  statistics: boolean;
  marketing: boolean;
  method: "implied" | "explicit" | null;
};

export type CookiebotRegulations = {
  gdprApplies: boolean;
  ccpaApplies: boolean;
  lgpdApplies: boolean;
};

export type CookiebotApi = {
  consent: CookiebotConsent;
  consented: boolean;
  declined: boolean;
  hasResponse: boolean;
  doNotTrack: boolean;
  regulations: CookiebotRegulations;
  submitCustomConsent: (
    optinPreferences: boolean,
    optinStatistics: boolean,
    optinMarketing: boolean
  ) => void;
  renew: () => void;
  withdraw: () => void;
  show: () => void;
  hide: () => void;
};

declare global {
  interface Window {
    Cookiebot?: CookiebotApi;
  }
}

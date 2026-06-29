"use client";

import { PRIVACY_HREF } from "./constants";

type ConsentBarProps = {
  onAcceptAll: () => void;
  onDeny: () => void;
  onCustomize: () => void;
};

export function ConsentBar({
  onAcceptAll,
  onDeny,
  onCustomize,
}: ConsentBarProps) {
  return (
    <div
      className="cookie-bar"
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
    >
      <p className="cookie-bar__text">
        We use cookies to run the site, analyze traffic, and support marketing.
        You can accept all, reject non-essential, or choose what to allow. See
        our{" "}
        <a href={PRIVACY_HREF} className="cookie-link">
          Privacy Policy
        </a>
        .
      </p>
      <div className="cookie-bar__actions">
        <button
          type="button"
          className="cookie-btn cookie-btn--ghost"
          onClick={onCustomize}
        >
          Customize
        </button>
        <button
          type="button"
          className="cookie-btn cookie-btn--outline"
          onClick={onDeny}
        >
          Reject all
        </button>
        <button
          type="button"
          className="cookie-btn cookie-btn--solid"
          onClick={onAcceptAll}
        >
          Accept all
        </button>
      </div>
    </div>
  );
}

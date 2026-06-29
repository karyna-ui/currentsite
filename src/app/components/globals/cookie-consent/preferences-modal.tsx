"use client";

import { useState } from "react";
import {
  ConsentCategories,
  ConsentCategoryKey,
  PRIVACY_HREF,
  TOGGLEABLE_CATEGORIES,
} from "./constants";

type PreferencesModalProps = {
  initial: ConsentCategories;
  onSaveSelection: (categories: ConsentCategories) => void;
  onAcceptAll: () => void;
  onDeny: () => void;
  onClose: () => void;
};

export function PreferencesModal({
  initial,
  onSaveSelection,
  onAcceptAll,
  onDeny,
  onClose,
}: PreferencesModalProps) {
  const [categories, setCategories] = useState<ConsentCategories>(initial);

  const toggle = (key: ConsentCategoryKey) =>
    setCategories((current) => ({ ...current, [key]: !current[key] }));

  const doNotSell = () =>
    onSaveSelection({ ...categories, statistics: false, marketing: false });

  return (
    <div className="cookie-modal__backdrop" onClick={onClose}>
      <div
        className="cookie-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Cookie preferences"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="cookie-modal__header">
          <h2 className="cookie-modal__title">Cookie preferences</h2>
          <button
            type="button"
            className="cookie-modal__close"
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="cookie-modal__body" data-lenis-prevent>
          <p className="cookie-modal__intro">
            We use cookies to run essential features and, with your consent, to
            analyze traffic and personalize marketing. Read more in our{" "}
            <a href={PRIVACY_HREF} className="cookie-link">
              Privacy Policy
            </a>
            .
          </p>

          <ul className="cookie-categories">
            <li className="cookie-category">
              <div className="cookie-category__head">
                <span className="cookie-category__label">Necessary</span>
                <span className="cookie-category__always">Always on</span>
              </div>
              <p className="cookie-category__description">
                Required for the site to function, such as security, network
                management, and accessibility. These cannot be switched off.
              </p>
            </li>

            {TOGGLEABLE_CATEGORIES.map(({ key, label, description }) => (
              <li className="cookie-category" key={key}>
                <div className="cookie-category__head">
                  <label className="cookie-switch">
                    <span className="cookie-category__label">{label}</span>
                    <input
                      type="checkbox"
                      checked={categories[key]}
                      onChange={() => toggle(key)}
                    />
                    <span className="cookie-switch__track" aria-hidden="true" />
                  </label>
                </div>
                <p className="cookie-category__description">{description}</p>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="cookie-link cookie-modal__do-not-sell"
            onClick={doNotSell}
          >
            Do not sell or share my personal information
          </button>
        </div>

        <div className="cookie-modal__footer">
          <a href={PRIVACY_HREF} className="cookie-link cookie-modal__details">
            Show details
          </a>
          <div className="cookie-modal__actions">
            <button
              type="button"
              className="cookie-btn cookie-btn--outline"
              onClick={onDeny}
            >
              Reject all
            </button>
            <button
              type="button"
              className="cookie-btn cookie-btn--ghost"
              onClick={() => onSaveSelection(categories)}
            >
              Allow selection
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
      </div>
    </div>
  );
}

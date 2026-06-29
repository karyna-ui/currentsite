"use client";

import "@/libs/types/cookiebot";
import { useCallback, useEffect, useState } from "react";
import { ConsentBar } from "./consent-bar";
import {
  ALL_DENIED,
  ALL_GRANTED,
  ConsentCategories,
  REOPEN_PREFERENCES_EVENT,
} from "./constants";
import { PreferencesModal } from "./preferences-modal";
import "./style.scss";

function readCurrentConsent(): ConsentCategories {
  if (typeof window === "undefined" || !window.Cookiebot) return ALL_DENIED;
  const { preferences, statistics, marketing } = window.Cookiebot.consent;
  return {
    preferences: Boolean(preferences),
    statistics: Boolean(statistics),
    marketing: Boolean(marketing),
  };
}

export function CookieConsent() {
  const [ready, setReady] = useState(false);
  const [barVisible, setBarVisible] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    let decided = false;
    const decideInitialVisibility = () => {
      if (decided || typeof window.Cookiebot?.hasResponse !== "boolean") return;
      decided = true;
      setReady(true);
      setBarVisible(!window.Cookiebot.hasResponse);
    };

    decideInitialVisibility();
    window.addEventListener("CookiebotOnLoad", decideInitialVisibility);
    window.addEventListener("CookiebotOnConsentReady", decideInitialVisibility);

    return () => {
      window.removeEventListener("CookiebotOnLoad", decideInitialVisibility);
      window.removeEventListener(
        "CookiebotOnConsentReady",
        decideInitialVisibility
      );
    };
  }, []);

  useEffect(() => {
    const openPreferences = () => {
      setReady(true);
      setPreferencesOpen(true);
    };

    const handleTriggerClick = (event: MouseEvent) => {
      const trigger = (event.target as HTMLElement | null)?.closest?.(
        "[data-cookie-settings]"
      );
      if (!trigger) return;
      event.preventDefault();
      openPreferences();
    };

    window.addEventListener(REOPEN_PREFERENCES_EVENT, openPreferences);
    document.addEventListener("click", handleTriggerClick);

    return () => {
      window.removeEventListener(REOPEN_PREFERENCES_EVENT, openPreferences);
      document.removeEventListener("click", handleTriggerClick);
    };
  }, []);

  const submit = useCallback((categories: ConsentCategories) => {
    window.Cookiebot?.submitCustomConsent(
      categories.preferences,
      categories.statistics,
      categories.marketing
    );
    setBarVisible(false);
    setPreferencesOpen(false);
  }, []);

  const acceptAll = useCallback(() => submit(ALL_GRANTED), [submit]);
  const denyAll = useCallback(() => submit(ALL_DENIED), [submit]);

  const closePreferences = useCallback(() => {
    setPreferencesOpen(false);
    setBarVisible(true);
  }, []);

  if (!ready) return null;

  return (
    <div className="cookie-consent">
      {barVisible && !preferencesOpen && (
        <ConsentBar
          onAcceptAll={acceptAll}
          onDeny={denyAll}
          onCustomize={() => setPreferencesOpen(true)}
        />
      )}
      {preferencesOpen && (
        <PreferencesModal
          initial={readCurrentConsent()}
          onSaveSelection={submit}
          onAcceptAll={acceptAll}
          onDeny={denyAll}
          onClose={closePreferences}
        />
      )}
    </div>
  );
}

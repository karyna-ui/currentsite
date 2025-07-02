import { usePostHog } from "posthog-js/react";

import { sendGTMEvent } from "@next/third-parties/google";
import { EVENTS } from "./events";

const signUpKeywords = [
  "deploy",
  "rent",
  "start training",
  "run inference",
  "talk to us",
  "start building",
  "explore latest models",
  "get started",
  "upgrade",
];

const checkSignUpIntent = (properties?: Record<string, unknown>): boolean => {
  const text = properties?.cta_text as string;

  return !!signUpKeywords.some((keyword) =>
    text?.toLowerCase().includes(keyword)
  );
};

export const useTracking = () => {
  const posthog = usePostHog();

  const track = (eventName: string, properties?: Record<string, unknown>) => {
    // PostHog tracking
    try {
      if (!posthog) return;
      posthog.capture(eventName, properties);
    } catch (error) {
      console.error("PostHog tracking failed:", error);
    }

    // GTM dataLayer tracking - only on client side
    if (typeof window !== "undefined") {
      // Push the regular event
      sendGTMEvent({ event: eventName, ...properties });

      // Check for signup intent and push additional event
      if (checkSignUpIntent(properties)) {
        sendGTMEvent({
          event: "signup_intent",
          event_category: "engagement",
          event_label: "marketing_to_app",
          ...properties,
        });
      }
    }
  };

  // Type-safe tracking - only accepts known EVENTS with proper parameter enforcement
  const trackEvent = <K extends keyof typeof EVENTS>(
    eventKey: K,
    props: Parameters<(typeof EVENTS)[K]>[0]
  ): void => {
    const eventFunction = EVENTS[eventKey];
    const eventData = (
      eventFunction as (props: Parameters<(typeof EVENTS)[K]>[0]) => {
        event: string;
        props: Record<string, unknown>;
      }
    )(props);
    track(eventData.event, eventData.props);
  };

  // Freeform tracking for dynamic events
  const trackCustom = (
    eventName: string,
    properties?: Record<string, unknown>
  ) => {
    track(eventName, properties);
  };

  return {
    trackEvent, // Type-safe: trackEvent('submitNewsletter', props)
    trackCustom, // Freeform: trackCustom('any:event_name', props)
  };
};

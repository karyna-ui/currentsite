import { usePostHog } from "posthog-js/react";
import { EVENTS } from "./events";

// Hook for components to track events with PostHog
export const useTracking = () => {
  const posthog = usePostHog();

  // Environment configuration
  const isDevelopment = process.env.NODE_ENV === "development";
  const shouldTrack =
    !isDevelopment || process.env.NEXT_PUBLIC_ENABLE_DEV_ANALYTICS === "true";

  // Internal tracking method with error handling
  const track = (eventName: string, properties?: Record<string, unknown>) => {
    try {
      if (!posthog || !shouldTrack) return;
      posthog.capture(eventName, properties);
    } catch (error) {
      if (isDevelopment) {
        console.warn("PostHog tracking failed:", error);
      }
    }
  };

  // Type-safe tracking - only accepts known EVENTS with proper parameter enforcement
  const trackEvent = <K extends keyof typeof EVENTS>(
    eventKey: K,
    props: Parameters<(typeof EVENTS)[K]>[0]
  ): void => {
    try {
      const eventFunction = EVENTS[eventKey];
      const eventData = (
        eventFunction as (props: Parameters<(typeof EVENTS)[K]>[0]) => {
          event: string;
          props: Record<string, unknown>;
        }
      )(props);
      track(eventData.event, eventData.props);
    } catch (error) {
      if (isDevelopment) {
        console.warn("Analytics tracking failed:", error);
      }
    }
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

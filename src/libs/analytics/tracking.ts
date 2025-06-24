import { usePostHog } from "posthog-js/react";
import { EVENTS } from "./events";

// Hook for components to track events with PostHog
export const useTracking = () => {
  const posthog = usePostHog();

  // Internal tracking method with error handling
  const track = (eventName: string, properties?: Record<string, unknown>) => {
    try {
      if (!posthog) return;
      posthog.capture(eventName, properties);
    } catch (error) {
      console.error("PostHog tracking failed:", error);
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

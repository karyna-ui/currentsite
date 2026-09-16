"use client";

import "@/libs/types/pylon";
import Script from "next/script";
import { useEffect, useState } from "react";

const VISITOR_ID_STORAGE_KEY = "pylon_visitor_id";
const ANONYMOUS_EMAIL_DOMAIN = "anonymous.hyperbolic.ai";
const ANONYMOUS_VISITOR_NAME = "Website Visitor";

function createVisitorId() {
  if (typeof crypto?.randomUUID === "function") return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`;
}

function resolveVisitorId() {
  try {
    const stored = localStorage.getItem(VISITOR_ID_STORAGE_KEY);
    if (stored) return stored;

    const created = createVisitorId();
    localStorage.setItem(VISITOR_ID_STORAGE_KEY, created);
    return created;
  } catch {
    return createVisitorId();
  }
}

export function PylonChat({ appId }: { appId: string }) {
  const [identified, setIdentified] = useState(false);

  useEffect(() => {
    const visitorId = resolveVisitorId();

    window.pylon = {
      chat_settings: {
        app_id: appId,
        email: `${visitorId}@${ANONYMOUS_EMAIL_DOMAIN}`,
        name: ANONYMOUS_VISITOR_NAME,
      },
    };

    setIdentified(true);
  }, [appId]);

  if (!identified) return null;

  return (
    <Script
      id="pylon-widget"
      src={`https://widget.usepylon.com/widget/${appId}`}
    />
  );
}

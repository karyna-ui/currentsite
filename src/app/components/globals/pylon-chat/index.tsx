"use client";

import type { PylonIdentity } from "@/libs/types/pylon";
import Script from "next/script";
import { useEffect, useState } from "react";

const IDENTITY_ENDPOINT = "/api/pylon-identity";

async function fetchPylonIdentity(signal: AbortSignal): Promise<PylonIdentity> {
  const response = await fetch(IDENTITY_ENDPOINT, { signal, cache: "no-store" });
  if (!response.ok) throw new Error(`Pylon identity request failed: ${response.status}`);
  return response.json();
}

export function PylonChat({ appId }: { appId: string }) {
  const [identified, setIdentified] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetchPylonIdentity(controller.signal)
      .then(({ email, name, emailHash }) => {
        window.pylon = {
          chat_settings: {
            app_id: appId,
            email,
            name,
            ...(emailHash && { email_hash: emailHash }),
          },
        };
        setIdentified(true);
      })
      .catch((error) => {
        if (!controller.signal.aborted) console.error(error);
      });

    return () => controller.abort();
  }, [appId]);

  if (!identified) return null;

  return (
    <Script
      id="pylon-widget"
      src={`https://widget.usepylon.com/widget/${appId}`}
    />
  );
}

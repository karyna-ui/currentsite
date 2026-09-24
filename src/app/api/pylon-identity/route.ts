import { createHmac, randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import type { PylonIdentity } from "@/libs/types/pylon";

const VISITOR_ID_COOKIE = "pylon_visitor_id";
const VISITOR_ID_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const HEX_PATTERN = /^[0-9a-f]+$/i;
const ANONYMOUS_EMAIL_DOMAIN = "anonymous.hyperbolic.ai";
const ANONYMOUS_VISITOR_NAME = "Website Visitor";

const signPylonEmail = (email: string, hexSecret: string) =>
  createHmac("sha256", Buffer.from(hexSecret, "hex")).update(email).digest("hex");

function resolveIdentitySecret() {
  const secret = process.env.PYLON_IDENTITY_SECRET;
  if (!secret) return undefined;
  if (!HEX_PATTERN.test(secret)) throw new Error("PYLON_IDENTITY_SECRET must be a hex string");
  return secret;
}

export async function GET() {
  const cookieStore = await cookies();
  const storedVisitorId = cookieStore.get(VISITOR_ID_COOKIE)?.value;
  const visitorId = storedVisitorId && UUID_PATTERN.test(storedVisitorId) ? storedVisitorId : randomUUID();

  const email = `${visitorId}@${ANONYMOUS_EMAIL_DOMAIN}`;
  const secret = resolveIdentitySecret();
  const identity: PylonIdentity = {
    email,
    name: ANONYMOUS_VISITOR_NAME,
    emailHash: secret ? signPylonEmail(email, secret) : undefined,
  };

  const response = NextResponse.json(identity, { headers: { "Cache-Control": "private, no-store" } });
  response.cookies.set(VISITOR_ID_COOKIE, visitorId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: VISITOR_ID_MAX_AGE_SECONDS,
  });
  return response;
}

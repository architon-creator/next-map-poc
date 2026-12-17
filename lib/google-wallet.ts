import { createSign } from "node:crypto";
import { pass } from "./boarding-pass";

const b64 = (v: object) => Buffer.from(JSON.stringify(v)).toString("base64url");

export function passData(issuerId: string) {
  const classId = `${issuerId}.${pass.carrierCode}${pass.flightNumber}_${pass.departure.slice(0, 10)}`;

  const flightClass = {
    id: classId,
    issuerName: pass.airline,
    reviewStatus: "UNDER_REVIEW",
    localScheduledDepartureDateTime: pass.departure,
    flightHeader: {
      carrier: { carrierIataCode: pass.carrierCode },
      flightNumber: pass.flightNumber,
    },
    origin: { airportIataCode: pass.from, terminal: pass.fromTerminal, gate: pass.gate },
    destination: { airportIataCode: pass.to, terminal: pass.toTerminal },
  };

  const flightObject = {
    id: `${classId}_${pass.bookingRef}_${pass.seat}`,
    classId,
    state: "ACTIVE",
    passengerName: pass.passenger,
    reservationInfo: { confirmationCode: pass.bookingRef },
    boardingAndSeatingInfo: { seatNumber: pass.seat, boardingGroup: pass.boardingGroup },
    barcode: { type: "QR_CODE", value: `POC-${pass.bookingRef}-${pass.seat}` },
  };

  return { flightClass, flightObject };
}

function signJwt(claims: object, privateKey: string) {
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64(claims)}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(privateKey, "base64url");
  return `${unsigned}.${signature}`;
}

export function walletSaveUrl(issuerId: string, email: string, privateKey: string) {
  const { flightClass, flightObject } = passData(issuerId);
  const jwt = signJwt(
    {
      iss: email,
      aud: "google",
      typ: "savetowallet",
      iat: Math.floor(Date.now() / 1000),
      origins: [],
      payload: { flightClasses: [flightClass], flightObjects: [flightObject] },
    },
    privateKey,
  );
  return `https://pay.google.com/gp/v/save/${jwt}`;
}

async function accessToken(email: string, privateKey: string) {
  const now = Math.floor(Date.now() / 1000);
  const assertion = signJwt(
    {
      iss: email,
      scope: "https://www.googleapis.com/auth/wallet_object.issuer",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 600,
    },
    privateKey,
  );
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error_description ?? "Google sign-in failed");
  return json.access_token as string;
}

/** Changes terminal and gate on the flight class, which updates every saved pass for the flight. */
export async function updateGate(issuerId: string, email: string, privateKey: string, terminal: string, gate: string) {
  const { flightClass } = passData(issuerId);
  const token = await accessToken(email, privateKey);
  const res = await fetch(`https://walletobjects.googleapis.com/walletobjects/v1/flightClass/${flightClass.id}`, {
    method: "PATCH",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({
      origin: { ...flightClass.origin, terminal, gate },
      reviewStatus: "UNDER_REVIEW",
    }),
  });
  if (!res.ok) {
    const json = await res.json().catch(() => ({}));
    throw new Error(json.error?.message ?? `Google returned ${res.status}`);
  }
}

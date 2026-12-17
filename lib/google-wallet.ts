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

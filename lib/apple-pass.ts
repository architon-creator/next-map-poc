// Apple Wallet semantic boarding pass (iOS 26+): builds the pass.json content only.
// Sample data from ./boarding-pass. This does NOT sign or package a .pkpass, so it can't be added to an iPhone.
// To go live you need an Apple Developer account, a Pass Type ID certificate,
// icon images, a manifest.json and a signature.

import { pass } from "./boarding-pass";

export function buildApplePass() {
  // Local times with UTC offset: Tokyo +09:00, Singapore +08:00
  const boarding = "2027-01-20T16:30:00+09:00";
  const departure = `${pass.departure}+09:00`;
  const arrival = "2027-01-20T23:30:00+08:00";

  return {
    formatVersion: 1,
    passTypeIdentifier: "pass.com.example.boardingpass", // replace
    teamIdentifier: "TEAMID1234", // replace
    serialNumber: `${pass.bookingRef}-${pass.seat}`,
    organizationName: pass.airline,
    description: `Boarding pass ${pass.from} to ${pass.to} (sample)`,
    preferredStyleSchemes: ["semanticBoardingPass", "boardingPass"],
    backgroundColor: "rgb(11, 37, 69)",
    foregroundColor: "rgb(255, 255, 255)",
    labelColor: "rgb(173, 200, 230)",
    barcodes: [
      { format: "PKBarcodeFormatQR", message: `POC-${pass.bookingRef}-${pass.seat}`, messageEncoding: "iso-8859-1" },
    ],

    semantics: {
      // Required
      airlineCode: pass.carrierCode,
      flightNumber: Number(pass.flightNumber),
      departureAirportCode: pass.from,
      departureCityName: "Tokyo",
      departureLocationTimeZone: "Asia/Tokyo",
      destinationAirportCode: pass.to,
      destinationCityName: "Singapore",
      destinationLocationTimeZone: "Asia/Singapore",
      originalBoardingDate: boarding,
      originalDepartureDate: departure,
      originalArrivalDate: arrival,
      passengerName: { givenName: "TEST", familyName: "PASSENGER" },
      // Recommended / optional
      transitProvider: pass.airline,
      departureTerminal: pass.fromTerminal,
      departureGate: pass.gate,
      destinationTerminal: pass.toTerminal,
      boardingGroup: pass.boardingGroup,
      seats: [{ seatNumber: pass.seat }],
    },

    // Fallback layout for iOS 25 and older
    boardingPass: {
      transitType: "PKTransitTypeAir",
      headerFields: [{ key: "gate", label: "GATE", value: pass.gate }],
      primaryFields: [
        { key: "from", label: "Tokyo", value: pass.from },
        { key: "to", label: "Singapore", value: pass.to },
      ],
      secondaryFields: [{ key: "name", label: "PASSENGER", value: pass.passenger }],
      auxiliaryFields: [
        { key: "flight", label: "FLIGHT", value: `${pass.carrierCode}${pass.flightNumber}` },
        { key: "seat", label: "SEAT", value: pass.seat },
        { key: "group", label: "GROUP", value: pass.boardingGroup },
      ],
    },
  };
}

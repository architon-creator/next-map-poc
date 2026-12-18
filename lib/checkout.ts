// Sample checkout data and payment state for the confirmation -> payment -> completion POC.
// State lives in sessionStorage so it survives the trip to the external payment site
// (same tab, same origin) and is gone when the tab closes.
// In a real app keep this on the server (booking status = PAID) and read it from there.

export const BOOKING = {
  id: "BK-20261218-001",
  flight: "XX001",
  route: "NRT → CJB",
  depart: "17:00",
  arrive: "23:30",
  amount: 52000,
};

export type PaymentState = "pending" | "paid" | "cancelled";

const key = (bookingId: string) => `payment:${bookingId}`;

export function getPaymentState(bookingId: string): PaymentState | null {
  try {
    return window.sessionStorage.getItem(key(bookingId)) as PaymentState | null;
  } catch {
    return null;
  }
}

export function setPaymentState(bookingId: string, state: PaymentState) {
  try {
    window.sessionStorage.setItem(key(bookingId), state);
  } catch {
    // storage blocked: the history guard on the completion page still works
  }
}

// Set NEXT_PUBLIC_PAYMENT_GATEWAY_URL to the real payment site. Default is the mock page.
export const PAYMENT_GATEWAY_URL =
  process.env.NEXT_PUBLIC_PAYMENT_GATEWAY_URL ?? "/mock-gateway";

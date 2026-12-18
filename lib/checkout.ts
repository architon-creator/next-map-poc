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

// history.length when the user left for the payment site. The return page uses it to
// work out how many history entries the payment trip added.
const departKey = (bookingId: string) => `payment-depart-length:${bookingId}`;

export function saveDepartLength(bookingId: string) {
  try {
    window.sessionStorage.setItem(departKey(bookingId), String(window.history.length));
  } catch {
    // storage blocked: the return page falls back to opening the completion page
  }
}

export function readDepartLength(bookingId: string): number | null {
  try {
    const v = window.sessionStorage.getItem(departKey(bookingId));
    return v ? Number(v) : null;
  } catch {
    return null;
  }
}

// Set by the return page when payment succeeds. The "paid" page reads it once, so it can
// tell the first visit (show success) from a later one via Back (show the error).
const justPaidKey = (bookingId: string) => `payment-just-paid:${bookingId}`;

export function markJustPaid(bookingId: string) {
  try {
    window.sessionStorage.setItem(justPaidKey(bookingId), "1");
  } catch {}
}

export function consumeJustPaid(bookingId: string): boolean {
  try {
    const v = window.sessionStorage.getItem(justPaidKey(bookingId));
    window.sessionStorage.removeItem(justPaidKey(bookingId));
    return v === "1";
  } catch {
    return false;
  }
}

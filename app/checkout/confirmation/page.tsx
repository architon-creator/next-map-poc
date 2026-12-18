"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BOOKING,
  PAYMENT_GATEWAY_URL,
  getPaymentState,
  saveDepartLength,
  setPaymentState,
} from "@/lib/checkout";

// Step 1: booking confirmation. "Pay now" sends the whole tab to the payment site.
export default function ConfirmationPage() {
  const router = useRouter();
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const check = () => {
      const state = getPaymentState(BOOKING.id);
      if (state === "paid") {
        // Already paid: never show the pay button again, go to the completion page.
        router.replace(`/checkout/complete?bookingId=${BOOKING.id}`);
      } else if (state === "pending" || state === "cancelled") {
        // User came back from the payment site without finishing.
        setPaymentState(BOOKING.id, "cancelled");
        setNotice("Payment was not completed. You can try again.");
      }
    };
    check();
    // Back/forward cache restores the page without re-running effects.
    const onPageShow = (e: PageTransitionEvent) => e.persisted && check();
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [router]);

  const payNow = () => {
    setPaymentState(BOOKING.id, "pending");
    saveDepartLength(BOOKING.id);
    const returnUrl = `${window.location.origin}/checkout/return`;
    const params = new URLSearchParams({
      bookingId: BOOKING.id,
      amount: String(BOOKING.amount),
      returnUrl,
    });
    window.location.assign(`${PAYMENT_GATEWAY_URL}?${params}`);
  };

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: 16 }}>
      <h1 style={{ fontSize: 20 }}>Confirm booking</h1>
      <div style={{ border: "1px solid #ccc", borderRadius: 12, padding: 16, marginBottom: 12 }}>
        <strong>{BOOKING.flight}</strong> · {BOOKING.route}
        <div>
          {BOOKING.depart} – {BOOKING.arrive}
        </div>
        <div style={{ marginTop: 8 }}>¥{BOOKING.amount.toLocaleString("en-US")}</div>
        <div style={{ color: "#666", fontSize: 13 }}>Booking {BOOKING.id} · Sample data</div>
      </div>
      {notice && <p style={{ color: "#b3261e" }}>{notice}</p>}
      <button
        onClick={payNow}
        style={{
          width: "100%",
          padding: 14,
          borderRadius: 12,
          border: "none",
          background: "#0b2545",
          color: "#fff",
          fontSize: 16,
        }}
      >
        Pay now
      </button>
    </main>
  );
}

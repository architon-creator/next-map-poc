"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BOOKING, getPaymentState, setPaymentState } from "@/lib/checkout";
import { useBackLock } from "@/lib/use-back-lock";

// Step 3: completion page, opened when the payment site sends the user back.
export default function CompletePage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("status") === "success") {
      setPaymentState(BOOKING.id, "paid");
      setReady(true);
    } else if (getPaymentState(BOOKING.id) === "paid") {
      setReady(true); // reload or revisit of a paid booking
    } else {
      router.replace("/checkout/confirmation"); // not paid: nothing to show here
    }
  }, [router]);

  // Back stays on this page instead of returning to the payment site.
  useBackLock(() => setBlocked(true));

  if (!ready) return null;

  // The tap below is the user interaction that arms the Back guard (see use-back-lock.ts).
  if (!revealed) {
    return (
      <main style={{ maxWidth: 420, margin: "0 auto", padding: 16 }}>
        <h1 style={{ fontSize: 20 }}>Payment received</h1>
        <p>Thank you. Your payment was successful.</p>
        <button onClick={() => setRevealed(true)} style={primary}>
          View booking
        </button>
      </main>
    );
  }

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: 16 }}>
      <h1 style={{ fontSize: 20 }}>Booking complete</h1>
      <p>
        {BOOKING.flight} · {BOOKING.route} · ¥{BOOKING.amount.toLocaleString("en-US")} paid.
      </p>
      <p style={{ color: "#666", fontSize: 13 }}>Booking {BOOKING.id} · Sample data</p>
      {blocked && (
        <p style={{ color: "#b3261e" }}>
          Your payment is complete. The Back button is turned off on this page.
        </p>
      )}
      {/* replace, so the exit does not leave extra entries behind this page */}
      <button
        onClick={() => router.replace("/")}
        style={primary}
      >
        Done
      </button>
    </main>
  );
}

const primary = {
  width: "100%",
  padding: 14,
  borderRadius: 12,
  border: "none",
  background: "#0b2545",
  color: "#fff",
  fontSize: 16,
};

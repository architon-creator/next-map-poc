"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BOOKING, getPaymentState } from "@/lib/checkout";

// Step 3: completion page, opened when the payment site sends the user back.
export default function CompletePage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Only the return page can mark a booking paid; the URL alone proves nothing.
    if (getPaymentState(BOOKING.id) === "paid") {
      setReady(true);
    } else {
      router.replace("/checkout/confirmation"); // not paid: nothing to show here
    }
  }, [router]);

  if (!ready) return null;

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: 16 }}>
      <h1 style={{ fontSize: 20 }}>Booking complete</h1>
      <p>
        {BOOKING.flight} · {BOOKING.route} · ¥{BOOKING.amount.toLocaleString("en-US")} paid.
      </p>
      <p style={{ color: "#666", fontSize: 13 }}>Booking {BOOKING.id} · Sample data</p>
      {/* replace, so the exit does not leave extra entries behind this page */}
      <button onClick={() => router.replace("/")} style={primary}>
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

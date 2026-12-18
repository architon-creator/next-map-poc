"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { BOOKING, consumeJustPaid, getPaymentState } from "@/lib/checkout";

// Sits directly behind the completion page in history.
// First visit (right after paying): success message.
// Any later visit (the user pressed Back from the completion page, or opened the pay
// page again): error page saying the booking is already paid.
export default function PaidPage() {
  const router = useRouter();
  const [view, setView] = useState<"loading" | "success" | "error">("loading");
  const firstVisit = useRef<boolean | null>(null);

  useEffect(() => {
    if (getPaymentState(BOOKING.id) !== "paid") {
      router.replace("/checkout/confirmation");
      return;
    }
    // Read the one-time flag once, even if React runs this effect twice in development.
    if (firstVisit.current === null) firstVisit.current = consumeJustPaid(BOOKING.id);
    setView(firstVisit.current ? "success" : "error");
  }, [router]);

  if (view === "loading") return null;
  const ok = view === "success";

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: 16 }}>
      <h1 style={{ fontSize: 20, color: ok ? "inherit" : "#b3261e" }}>
        {ok ? "Payment received" : "Payment already completed"}
      </h1>
      <p>
        {ok
          ? "Thank you. Your payment was successful."
          : "This booking is already paid, so you can't go back to the payment page."}
      </p>
      <p style={{ color: "#666", fontSize: 13 }}>Booking {BOOKING.id} · Sample data</p>
      {/* push, so Back from the completion page returns here */}
      <button
        onClick={() => router.push("/checkout/complete")}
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
        View booking
      </button>
    </main>
  );
}

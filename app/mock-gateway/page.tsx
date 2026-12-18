"use client";

import { useEffect, useState } from "react";

// Stands in for the external payment site. A real gateway is another origin; this page
// behaves the same way for history: it is a separate entry in the tab's history, and it
// returns the user with a plain location change (which adds one more entry).
export default function MockGatewayPage() {
  const [params, setParams] = useState<URLSearchParams | null>(null);
  useEffect(() => setParams(new URLSearchParams(window.location.search)), []);

  const returnUrl = params?.get("returnUrl") ?? "/checkout/complete";
  const bookingId = params?.get("bookingId") ?? "";
  const amount = Number(params?.get("amount") ?? 0);

  const goBack = (status: "success" | "cancelled") => {
    const q = new URLSearchParams({ bookingId, status, txn: `TX-${Date.now()}` });
    window.location.assign(`${returnUrl}?${q}`);
  };

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: 16 }}>
      <h1 style={{ fontSize: 20 }}>Sample payment site</h1>
      <p style={{ color: "#666" }}>
        Pretend this is an external website. Amount: ¥{amount.toLocaleString("en-US")}
      </p>
      <button onClick={() => goBack("success")} style={btn("#0b2545", "#fff")}>
        Pay (success)
      </button>
      <button onClick={() => goBack("cancelled")} style={btn("#eee", "#000")}>
        Cancel
      </button>
    </main>
  );
}

const btn = (bg: string, color: string) => ({
  display: "block",
  width: "100%",
  padding: 14,
  marginBottom: 12,
  borderRadius: 12,
  border: "none",
  background: bg,
  color,
  fontSize: 16,
});

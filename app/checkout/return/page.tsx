"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { BOOKING, markJustPaid, readDepartLength, setPaymentState } from "@/lib/checkout";

// Step 3: the payment site sends the user here. This page never stays in history.
//
// History now looks like [..., confirmation, payment site, (more payment pages), return].
// We record the result, then step back to the confirmation entry. The confirmation page
// sees "paid" and replaces itself with the paid page, so the payment site is left
// only in forward history. Browser Back from the completion page goes to whatever the
// user had before the confirmation page, never to the payment site.
export default function ReturnPage() {
  const router = useRouter();

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const paid = q.get("status") === "success";
    setPaymentState(BOOKING.id, paid ? "paid" : "cancelled");
    if (paid) markJustPaid(BOOKING.id);

    const departLength = readDepartLength(BOOKING.id);
    const added = departLength ? window.history.length - departLength : 0;
    const target = paid ? "/checkout/paid" : "/checkout/confirmation";

    if (added >= 1 && added <= 20) {
      // history.length at departure was the confirmation entry's position, so the
      // entries after it (payment pages + this one) number window.history.length - departLength.
      window.history.go(-added);
    }
    // Fallback if the step back did not happen (storage blocked, history cap, unusual flow).
    const t = window.setTimeout(() => router.replace(target), 1500);
    return () => window.clearTimeout(t);
  }, [router]);

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: 16 }}>
      <p>Finishing payment…</p>
    </main>
  );
}

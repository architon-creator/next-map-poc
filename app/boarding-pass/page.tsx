import { pass } from "@/lib/boarding-pass";

export const metadata = { title: "Boarding pass" };

export default function BoardingPassPage() {
  const rows = [
    ["Passenger", pass.passenger],
    ["Flight", `${pass.carrierCode}${pass.flightNumber}`],
    ["Departure", pass.departure.slice(0, 16).replace("T", " ")],
    ["Terminal / Gate", `${pass.fromTerminal} / ${pass.gate}`],
    ["Seat", pass.seat],
    ["Booking", pass.bookingRef],
  ];
  return (
    <main style={{ maxWidth: 360, margin: "0 auto", padding: 16 }}>
      <h1 style={{ fontSize: 20 }}>Boarding pass (sample)</h1>
      <div style={{ border: "1px solid #ccc", borderRadius: 12, padding: 16 }}>
        <p style={{ fontSize: 28, margin: 0 }}>{pass.from} → {pass.to}</p>
        <dl>
          {rows.map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0" }}>
              <dt style={{ color: "#666" }}>{k}</dt>
              <dd style={{ margin: 0 }}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <a href="/api/wallet-pass" style={{ display: "block", marginTop: 16, padding: 14, borderRadius: 999, background: "#000", color: "#fff", textAlign: "center", textDecoration: "none" }}>
        Add to Google Wallet
      </a>
      <a href="/api/apple-pass" style={{ display: "block", marginTop: 12, padding: 14, borderRadius: 999, background: "#000", color: "#fff", textAlign: "center", textDecoration: "none" }}>
        Add to Apple Wallet
      </a>
    </main>
  );
}

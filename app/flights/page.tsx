// Sample flight selection page, shown inside the mobile app's web view. Made-up flights.
export const metadata = { title: "Select flight" };

const flights = [
  { id: "XX001", depart: "17:00", arrive: "23:30", price: 52000 },
  { id: "XX003", depart: "09:30", arrive: "16:00", price: 61000 },
  { id: "XX005", depart: "23:55", arrive: "06:25 (+1)", price: 47000 },
];

export default async function FlightsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const q = await searchParams;
  const base = new URLSearchParams(
    ["from", "to", "date", "adults"].map((k) => [k, String(q[k] ?? "")]),
  ).toString();

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: 16 }}>
      <h1 style={{ fontSize: 20 }}>
        {q.from} → {q.to}
      </h1>
      <p style={{ color: "#666" }}>
        {q.date} · Adults: {q.adults} · Sample flights
      </p>
      {flights.map((f) => (
        <a
          key={f.id}
          href={`/flights?${base}&selected=${f.id}`}
          style={{
            display: "block",
            border: q.selected === f.id ? "2px solid #0b2545" : "1px solid #ccc",
            borderRadius: 12,
            padding: 16,
            marginBottom: 12,
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <strong>{f.id}</strong> {f.depart} – {f.arrive}
          <div>¥{f.price.toLocaleString("en-US")} {q.selected === f.id ? "· Selected" : ""}</div>
        </a>
      ))}
    </main>
  );
}

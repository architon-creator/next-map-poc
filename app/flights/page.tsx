// Sample flight selection page, shown inside the mobile app's web view. Made-up flights.
import { parseSort, sortFlights, sortOptions, flights } from "@/lib/flights";

const sortLabels = { price: "Price", departure: "Departure" } as const;

export const metadata = { title: "Select flight" };


export default async function FlightsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const q = await searchParams;
  const sort = parseSort(q.sort);
  const base = new URLSearchParams(
    ["from", "to", "date", "adults"].map((k) => [k, String(q[k] ?? "")]),
  ).toString();
  const withSort = sort ? `${base}&sort=${sort}` : base;

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: 16 }}>
      <h1 style={{ fontSize: 20 }}>
        {q.from} → {q.to}
      </h1>
      <p style={{ color: "#666" }}>
        {q.date} · Adults: {q.adults} · Sample flights
      </p>
      <nav aria-label="Sort by" style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <span>Sort by</span>
        {sortOptions.map((option) => (
          <a
            key={option}
            href={`/flights?${base}&sort=${option}${q.selected ? `&selected=${q.selected}` : ""}`}
            aria-current={sort === option ? "true" : undefined}
            style={{ fontWeight: sort === option ? 700 : 400 }}
          >
            {sortLabels[option]}
          </a>
        ))}
      </nav>
      {sortFlights(flights, sort).map((f) => (
        <a
          key={f.id}
          href={`/flights?${withSort}&selected=${f.id}`}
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

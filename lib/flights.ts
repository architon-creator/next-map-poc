// Sample flight data and sorting for the flight selection page (FLT-001). Made-up flights.
export type Flight = {
  id: string;
  depart: string; // local time, "HH:MM"
  arrive: string;
  price: number;
};

export const flights: Flight[] = [
  { id: "XX001", depart: "17:00", arrive: "23:30", price: 52000 },
  { id: "XX003", depart: "09:30", arrive: "16:00", price: 61000 },
  { id: "XX005", depart: "23:55", arrive: "06:25 (+1)", price: 47000 },
];

export const sortOptions = ["price", "departure"] as const;
export type SortKey = (typeof sortOptions)[number];

// Anything that is not a known option means "no sort": keep the data order.
export function parseSort(value: string | undefined): SortKey | undefined {
  return sortOptions.find((option) => option === value);
}

// "HH:MM" strings with a leading zero compare correctly as text. Ties keep the data order.
export function sortFlights(list: Flight[], sort: SortKey | undefined): Flight[] {
  const copy = [...list];
  if (sort === "price") return copy.sort((a, b) => a.price - b.price);
  if (sort === "departure") return copy.sort((a, b) => a.depart.localeCompare(b.depart));
  return copy;
}

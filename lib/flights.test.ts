import { describe, expect, it } from "vitest";
import { type Flight, flights, parseSort, sortFlights } from "./flights";

// The price order and the departure order must differ, otherwise a wrong sort could pass by accident.
const sample: Flight[] = [
  { id: "A", depart: "17:00", arrive: "23:30", price: 52000 },
  { id: "B", depart: "09:30", arrive: "16:00", price: 61000 },
  { id: "C", depart: "23:55", arrive: "06:25 (+1)", price: 47000 },
];

const ids = (list: Flight[]) => list.map((f) => f.id);

describe("FLT-001 sort flights", () => {
  it("AC-1: sorting by price lists flights from lowest to highest price", () => {
    expect(ids(sortFlights(sample, "price"))).toEqual(["C", "A", "B"]);
  });

  it("AC-2: sorting by departure lists flights from earliest to latest departure", () => {
    expect(ids(sortFlights(sample, "departure"))).toEqual(["B", "A", "C"]);
  });

  it("default: no sort keeps the data order", () => {
    expect(ids(sortFlights(sample, undefined))).toEqual(["A", "B", "C"]);
  });

  it("does not change the list it was given", () => {
    const before = ids(sample);
    sortFlights(sample, "price");
    expect(ids(sample)).toEqual(before);
  });

  it("ties keep the data order", () => {
    const tied: Flight[] = [
      { id: "X", depart: "10:00", arrive: "12:00", price: 50000 },
      { id: "Y", depart: "10:00", arrive: "13:00", price: 50000 },
    ];
    expect(ids(sortFlights(tied, "price"))).toEqual(["X", "Y"]);
    expect(ids(sortFlights(tied, "departure"))).toEqual(["X", "Y"]);
  });

  it("the real sample data sorts as the story describes", () => {
    expect(ids(sortFlights(flights, "price"))).toEqual(["XX005", "XX001", "XX003"]);
    expect(ids(sortFlights(flights, "departure"))).toEqual(["XX003", "XX001", "XX005"]);
  });
});

describe("FLT-001 sort choice from the URL", () => {
  it("accepts the two known options", () => {
    expect(parseSort("price")).toBe("price");
    expect(parseSort("departure")).toBe("departure");
  });

  it("falls back to no sort for missing or unknown values", () => {
    expect(parseSort(undefined)).toBeUndefined();
    expect(parseSort("")).toBeUndefined();
    expect(parseSort("duration")).toBeUndefined();
    expect(parseSort("<script>")).toBeUndefined();
  });
});

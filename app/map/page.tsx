import RouteMap from "@/components/RouteMap";

export const metadata = { title: "Route map" };

export default function MapPage() {
  return (
    <main>
      <h1 style={{ padding: "16px 16px 0", fontSize: 20 }}>Route map POC</h1>
      <RouteMap />
    </main>
  );
}

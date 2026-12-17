import MapLibreRouteMap from "@/components/MapLibreRouteMap";

export const metadata = { title: "Route map (MapLibre)" };

export default function MapLibrePage() {
  return (
    <main>
      <h1 style={{ padding: "16px 16px 0", fontSize: 20 }}>Route map POC: MapLibre</h1>
      <MapLibreRouteMap />
    </main>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { dest, hub, type Dest } from "@/lib/routes";

// Free OpenStreetMap tiles, no API key.
const STYLE = "https://tiles.openfreemap.org/styles/positron";
const GREEN = "#0f9d7a";

// Keep the map Pacific-centred: the Americas sit east of Japan.
const east = (lon: number) => (lon < -20 ? lon + 360 : lon);

// Curved line, calculated on the flat map so it looks smooth on screen.
function arc(d: Dest): [number, number][] {
  const a = maplibregl.MercatorCoordinate.fromLngLat([hub.lon, hub.lat]);
  const b = maplibregl.MercatorCoordinate.fromLngLat([east(d.lon), d.lat]);
  const cx = (a.x + b.x) / 2;
  const cy = (a.y + b.y) / 2 - Math.hypot(b.x - a.x, b.y - a.y) * 0.2;
  return Array.from({ length: 65 }, (_, i) => {
    const t = i / 64;
    const u = 1 - t;
    const p = new maplibregl.MercatorCoordinate(
      u * u * a.x + 2 * u * t * cx + t * t * b.x,
      u * u * a.y + 2 * u * t * cy + t * t * b.y,
    ).toLngLat();
    return [p.lng, p.lat];
  });
}

const routes: GeoJSON.FeatureCollection = {
  type: "FeatureCollection",
  features: dest
    .filter((d) => !d.nr)
    .map((d) => ({
      type: "Feature",
      properties: { code: d.code, t: d.t },
      geometry: { type: "LineString", coordinates: arc(d) },
    })),
};

export default function MapLibreRouteMap() {
  const box = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [sel, setSel] = useState<Dest | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [noWebGL, setNoWebGL] = useState(false);

  useEffect(() => {
    maplibregl.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
    const points: [number, number][] = [
      [hub.lon, hub.lat],
      ...dest.map((d): [number, number] => [east(d.lon), d.lat]),
    ];
    const bounds = points.reduce((all, p) => all.extend(p), new maplibregl.LngLatBounds(points[0], points[0]));
    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: box.current!,
        style: STYLE,
        bounds,
        fitBoundsOptions: { padding: 40 },
        dragRotate: false,
        pitchWithRotate: false,
      });
    } catch {
      // MapLibre needs WebGL2, which some browsers do not have.
      setNoWebGL(true);
      return;
    }
    mapRef.current = map;
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }));

    let loaded = false;
    map.on("error", () => {
      if (!loaded) setFailed(true);
    });
    map.on("load", () => {
      loaded = true;
      setFailed(false);
      map.addSource("routes", { type: "geojson", data: routes });
      for (const [id, charter] of [["scheduled", false], ["charter", true]] as const) {
        map.addLayer({
          id,
          type: "line",
          source: "routes",
          filter: [charter ? "==" : "!=", ["get", "t"], "Charter"],
          layout: { "line-cap": "round" },
          paint: {
            "line-color": GREEN,
            "line-width": 1.6,
            "line-opacity": 0.65,
            ...(charter ? { "line-dasharray": [0.5, 2.5] } : {}),
          },
        });
      }
      map.addLayer({
        id: "selected",
        type: "line",
        source: "routes",
        filter: ["==", ["get", "code"], ""],
        layout: { "line-cap": "round" },
        paint: { "line-color": GREEN, "line-width": 4 },
      });
      setReady(true);
    });

    const all = [...dest, { ...hub, t: "", dx: 0, dy: 0 } as Dest];
    for (const d of all) {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.title = d.name;
      pin.setAttribute("aria-label", d.name);
      pin.style.cssText = `width:14px;height:14px;padding:0;border-radius:50%;border:3px solid ${GREEN};background:#fff;cursor:pointer`;
      if (d.code !== hub.code) pin.addEventListener("click", () => setSel(d));
      new maplibregl.Marker({ element: pin }).setLngLat([east(d.lon), d.lat]).addTo(map);
    }

    return () => map.remove();
  }, []);

  useEffect(() => {
    if (ready) mapRef.current?.setFilter("selected", ["==", ["get", "code"], sel?.code ?? ""]);
  }, [sel, ready]);

  return (
    <div>
      <div ref={box} style={{ width: "100%", height: "60vh", display: noWebGL ? "none" : undefined }} />
      {noWebGL && (
        <p role="alert" style={{ padding: "8px 16px" }}>
          This browser cannot show the MapLibre map (WebGL2 is needed). <a href="/map">Open the D3 map</a>.
        </p>
      )}
      {failed && <p role="alert" style={{ padding: "8px 16px" }}>The map tiles could not be loaded.</p>}
      <p style={{ padding: "8px 16px" }}>
        {sel
          ? sel.nr
            ? `${sel.name}: no airport. Nearest is Coimbatore (CJB).`
            : `${hub.name} (${hub.code}) to ${sel.name} (${sel.code}): ${sel.t} flights`
          : "Tap a pin or a city to see its route. Solid: scheduled. Dotted: charter."}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "0 16px 16px" }}>
        {dest.map((d) => (
          <button key={d.code} type="button" aria-pressed={sel === d} onClick={() => setSel(d)}>
            {d.code} {d.name}
          </button>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import { dest, hub, type Dest } from "@/lib/routes";

const W = 1200;
const H = 640;
const PIN = "M0,0C-6,-9 -11,-13 -11,-19A11,11 0 1,1 11,-19C11,-13 6,-9 0,0Z";

export default function RouteMap() {
  const [sel, setSel] = useState<Dest | null>(null);
  const [zoom, setZoom] = useState(100);

  const { land, project } = useMemo(() => {
    const topo = world as unknown as Topology;
    const countries = feature(topo, topo.objects.countries as never) as unknown as GeoJSON.FeatureCollection;
    const proj = geoNaturalEarth1().rotate([-150, 0]).fitSize([W, H], { type: "Sphere" });
    proj.scale(proj.scale() * 1.6).translate([720, H / 2 + 110]);
    const path = geoPath(proj);
    return {
      land: countries.features.map((f) => path(f) ?? ""),
      project: (lon: number, lat: number) => proj([lon, lat]) as [number, number],
    };
  }, []);

  const h = project(hub.lon, hub.lat);
  const arc = (b: [number, number]) => {
    const len = Math.hypot(b[0] - h[0], b[1] - h[1]);
    return `M${h[0]},${h[1]}Q${(h[0] + b[0]) / 2},${(h[1] + b[1]) / 2 - len * 0.28} ${b[0]},${b[1]}`;
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 8, padding: "8px 16px" }}>
        <button onClick={() => setZoom((z) => Math.max(100, z - 50))} aria-label="Zoom out">-</button>
        <button onClick={() => setZoom((z) => Math.min(400, z + 50))} aria-label="Zoom in">+</button>
      </div>
      <div style={{ overflowX: "auto", background: "#f1f4f5" }}>
        <svg viewBox="0 0 1500 720" style={{ display: "block", width: `${zoom}%`, height: "auto" }} role="img" aria-label="Route map from Tokyo Narita">
          {land.map((d, i) => (
            <path key={i} d={d} fill="#dde1e3" />
          ))}
          {dest.filter((d) => !d.nr).map((d) => (
            <path
              key={d.code}
              d={arc(project(d.lon, d.lat))}
              fill="none"
              stroke="#0f9d7a"
              strokeWidth={sel === d ? 2.6 : d.t === "Charter" ? 2 : 1.5}
              strokeDasharray={d.t === "Charter" ? "1.5 4" : undefined}
              strokeLinecap="round"
              opacity={sel === d ? 1 : 0.55}
            />
          ))}
          {[...dest, { ...hub, t: "", dx: 0, dy: -36, hub: true }].map((d) => {
            const p = project(d.lon, d.lat);
            return (
              <g key={d.code} transform={`translate(${p[0]},${p[1]})`} onClick={() => "hub" in d || setSel(d as Dest)} style={{ cursor: "pointer" }}>
                <path d={PIN} fill="#0f9d7a" />
                <circle cy={-19} r={4} fill="#fff" />
                <text x={d.dx} y={d.dy} textAnchor="middle" fontSize={13} fill="#191919">{d.code}</text>
                <text x={d.dx} y={d.dy + 15} textAnchor="middle" fontSize={13} fill="#191919">{d.name}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <p style={{ padding: "8px 16px" }}>
        {sel
          ? sel.nr
            ? `${sel.name}: no airport. Nearest is Coimbatore (CJB).`
            : `${hub.name} (${hub.code}) to ${sel.name} (${sel.code}): ${sel.t} flights`
          : "Tap a pin to see its route."}
      </p>
    </div>
  );
}

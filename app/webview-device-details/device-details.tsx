"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    ReactNativeWebView?: {
      injectedObjectJson?: () => string | null;
      postMessage: (message: string) => void;
    };
  }
}

type State =
  | { status: "checking" | "unavailable" | "invalid" }
  | { status: "connected"; details: Record<string, string> };

const statusText = {
  checking: "Checking mobile bridge...",
  unavailable: "Bridge unavailable (open this page inside the mobile app)",
  invalid: "Bridge connected, but the data is invalid",
  connected: "Connected",
};

function parse(json: string): State {
  try {
    const value: unknown = JSON.parse(json);
    if (value && typeof value === "object" && !Array.isArray(value)) {
      const entries = Object.entries(value).map(([k, v]) => [k, String(v)]);
      return { status: "connected", details: Object.fromEntries(entries) };
    }
  } catch {}
  return { status: "invalid" };
}

export default function DeviceDetails() {
  const [state, setState] = useState<State>({ status: "checking" });

  useEffect(() => {
    // The app may inject the data just after the page loads, so retry for about 2 seconds.
    let tries = 0;
    const timer = setInterval(() => {
      const json = window.ReactNativeWebView?.injectedObjectJson?.();
      if (json) setState(parse(json));
      else if (++tries < 20) return;
      else setState({ status: "unavailable" });
      clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: 16 }}>
      <h1 style={{ fontSize: 20 }}>Device details</h1>
      <p role="status">{statusText[state.status]}</p>
      {state.status === "connected" && (
        <>
          <dl>
            {Object.entries(state.details).map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #ddd" }}>
                <dt style={{ color: "#666" }}>{k}</dt>
                <dd style={{ margin: 0 }}>{v}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            onClick={() => window.ReactNativeWebView?.postMessage("Hello from the web page")}
            style={{ width: "100%", padding: 14, borderRadius: 999, border: 0, background: "#0b2545", color: "#fff" }}
          >
            Send message to app
          </button>
        </>
      )}
    </main>
  );
}

"use client";

import { useEffect } from "react";

// Keeps the user on the current page when they press the browser Back button.
//
// Why: after paying, history looks like [confirmation, payment site, completion].
// Back would land on the payment site. We push one extra entry for this same URL, and
// every time Back pops it we push it again, so Back always stays here.
export function useBackLock(onBlocked?: () => void) {
  useEffect(() => {
    const url = window.location.href;
    window.history.pushState({ backLock: true }, "", url);

    const onPopState = () => {
      window.history.pushState({ backLock: true }, "", url);
      onBlocked?.();
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

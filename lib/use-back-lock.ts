"use client";

import { useEffect } from "react";

// Keeps the user on the current page when they press the browser Back button.
//
// Why: after paying, history looks like [confirmation, payment site, completion].
// Back would land on the payment site. We push one extra entry for this same URL, and
// every time Back pops it we push it again, so Back always stays here.
//
// Chrome ignores (skips) history entries that a page adds before the user has touched
// the page, so a guard pushed on load does nothing in a real browser. We therefore push
// it only once the page has had a user interaction (tap, click, key press, scroll).
export function useBackLock(onBlocked?: () => void) {
  useEffect(() => {
    const url = window.location.href;
    let armed = false;

    const arm = () => {
      if (armed) return;
      armed = true;
      removeGestureListeners();
      window.history.pushState({ backLock: true }, "", url);
    };

    const events = ["pointerdown", "touchstart", "keydown", "wheel"] as const;
    const removeGestureListeners = () =>
      events.forEach((e) => window.removeEventListener(e, arm));

    if (navigator.userActivation?.hasBeenActive) {
      arm();
    } else {
      events.forEach((e) => window.addEventListener(e, arm, { passive: true }));
    }

    const onPopState = () => {
      if (!armed) return;
      window.history.pushState({ backLock: true }, "", url);
      onBlocked?.();
    };
    window.addEventListener("popstate", onPopState);

    return () => {
      removeGestureListeners();
      window.removeEventListener("popstate", onPopState);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

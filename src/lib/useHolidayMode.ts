"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { getNearestHoliday } from "@/lib/holidays";

const STORAGE_KEY = "holiday-mode";
const EVENT_NAME = "holiday-theme-change";

function subscribe(callback: () => void) {
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY) === "on";
}

function getServerSnapshot() {
  return false;
}

function applyHolidayAttribute(enabled: boolean, holidayId: string | undefined) {
  if (enabled && holidayId) {
    document.documentElement.setAttribute("data-holiday", holidayId);
  } else {
    document.documentElement.removeAttribute("data-holiday");
  }
}

export function useHolidayMode() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  // Pages are prerendered, so the date is only read in the browser: a build-time holiday would go stale.
  const holiday = useSyncExternalStore(subscribe, () => getNearestHoliday(), () => null);
  const holidayId = holiday?.id;

  useEffect(() => {
    applyHolidayAttribute(enabled, holidayId);
  }, [enabled, holidayId]);

  const toggle = useCallback(() => {
    const next = !getSnapshot();

    const commit = () => {
      window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
      applyHolidayAttribute(next, holidayId);
      window.dispatchEvent(new Event(EVENT_NAME));
    };

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startViewTransition = (
      document as Document & {
        startViewTransition?: (callback: () => void) => { ready: Promise<void> };
      }
    ).startViewTransition;

    if (startViewTransition && !prefersReducedMotion) {
      const transition = startViewTransition.call(document, () => {
        flushSync(commit);
      });

      transition.ready.then(() => {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        const endRadius = Math.hypot(cx, cy);

        document.documentElement.animate(
          {
            clipPath: [
              `circle(4px at ${cx}px ${cy}px)`,
              `circle(${endRadius}px at ${cx}px ${cy}px)`,
            ],
          },
          {
            duration: 1500,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      });
    } else {
      commit();
    }
  }, [holidayId]);

  return { enabled, toggle, holiday };
}

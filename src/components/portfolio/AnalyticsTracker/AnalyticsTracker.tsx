"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    // Only run in the browser
    if (typeof window === "undefined") return;

    // Check if we've already tracked a visit for this session
    const hasTracked = sessionStorage.getItem("tracked_visit");
    
    if (!hasTracked) {
      // Small timeout to not block initial page rendering
      const timeoutId = setTimeout(() => {
        fetch("/api/public/analytics", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ path: pathname }),
        })
        .then(res => {
          if (res.ok) {
            sessionStorage.setItem("tracked_visit", "true");
          }
        })
        .catch(err => console.error("Analytics error:", err));
      }, 1000);

      return () => clearTimeout(timeoutId);
    }
  }, [pathname]);

  return null; // Silent component
}

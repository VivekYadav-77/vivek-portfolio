"use client";
import { useEffect, useState } from "react";
import { DEV_QUOTES, styles } from '@/constants/dev-pipeline';

// ─── ANIMATED QUOTES FALLBACK ──────────────────────────────────────────────
export default function DevQuotesFallback({ status = "loading" }: { status?: string }) {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState("in");

  useEffect(() => {
    const hold = setTimeout(() => {
      setPhase("out");
      setTimeout(() => {
        setIdx(i => (i + 1) % DEV_QUOTES.length);
        setPhase("in");
      }, 600);
    }, 5000);
    return () => clearTimeout(hold);
  }, [idx]);

  const quote = DEV_QUOTES[idx];

  // Determine the status message
  let statusMessage = "Connecting to GitHub…";
  let showSpinner = true;
  
  if (status === "error") {
    statusMessage = "GitHub API limit reached. Showing cached quotes...";
    showSpinner = false;
  } else if (status === "empty") {
    statusMessage = "No active repos found. Add 'active-dev' topic to your repos!";
    showSpinner = false;
  }

  return (
    <div style={styles.quotesWrapper as any}>
      {/* Progress bar */}
      <div style={styles.progressTrack as any}>
        <div key={idx} style={styles.progressBar as any} />
      </div>

      <div style={styles.quoteArea as any}>
        {/* Quote number */}
        <span style={styles.quoteNum as any}>
          {String(idx + 1).padStart(2, "0")} / {String(DEV_QUOTES.length).padStart(2, "0")}
        </span>

        {/* Quote text */}
        <div
          key={`q-${idx}`}
          style={{
            ...(styles.quoteBlock as any),
            opacity: phase === "in" ? 1 : 0,
            transform: phase === "in" ? "translateY(0)" : "translateY(-6px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <p style={styles.quoteText as any}>"{quote.text}"</p>
          <span style={styles.authorName as any}>— {quote.author}</span>
        </div>

        {/* Dots nav */}
        <div style={styles.dotsNav as any}>
          {DEV_QUOTES.map((_, i) => (
            <span
              key={i}
              style={{
                ...(styles.navDot as any),
                background: i === idx ? "var(--dp-accent)" : "var(--dp-border)",
                transform: i === idx ? "scale(1.3)" : "scale(1)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Footer status */}
      <div style={styles.statusFooter as any}>
        {showSpinner && <div style={styles.spinnerRing as any} />}
        <span style={styles.statusText as any}>{statusMessage}</span>
      </div>
    </div>
  );
}

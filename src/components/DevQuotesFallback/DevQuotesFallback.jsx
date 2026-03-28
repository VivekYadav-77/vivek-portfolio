import { useEffect, useState } from "react";
import { DEV_QUOTES, styles } from '../../constants/devPipeline';

// ─── ANIMATED QUOTES FALLBACK ──────────────────────────────────────────────
export default function DevQuotesFallback() {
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

  return (
    <div style={styles.quotesWrapper}>
      {/* Progress bar */}
      <div style={styles.progressTrack}>
        <div key={idx} style={styles.progressBar} />
      </div>

      <div style={styles.quoteArea}>
        {/* Quote number */}
        <span style={styles.quoteNum}>
          {String(idx + 1).padStart(2, "0")} / {String(DEV_QUOTES.length).padStart(2, "0")}
        </span>

        {/* Quote text */}
        <div
          key={`q-${idx}`}
          style={{
            ...styles.quoteBlock,
            opacity: phase === "in" ? 1 : 0,
            transform: phase === "in" ? "translateY(0)" : "translateY(-6px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <p style={styles.quoteText}>"{quote.text}"</p>
          <span style={styles.authorName}>— {quote.author}</span>
        </div>

        {/* Dots nav */}
        <div style={styles.dotsNav}>
          {DEV_QUOTES.map((_, i) => (
            <span
              key={i}
              style={{
                ...styles.navDot,
                background: i === idx ? "var(--dp-accent)" : "var(--dp-border)",
                transform: i === idx ? "scale(1.3)" : "scale(1)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Footer status */}
      <div style={styles.statusFooter}>
        <div style={styles.spinnerRing} />
        <span style={styles.statusText}>Connecting to GitHub…</span>
      </div>
    </div>
  );
}

import { useState, useEffect, useRef } from "react";
 
const QUOTES = [
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese proverb" },
  { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
  { text: "Every great developer you know got there by solving problems they were unqualified to solve.", author: "Patrick McKenzie" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
];
 
const INTERVAL = 6000; // ms per quote
 
export default function FallbackQuotes() {
  const [index,    setIndex]    = useState(0);
  const [phase,    setPhase]    = useState("in");   // "in" | "out"
  const [countdown, setCountdown] = useState(30);
  const nextIndex = useRef(0);
 
  // Quote cycling
  useEffect(() => {
    const timer = setInterval(() => {
      nextIndex.current = (index + 1) % QUOTES.length;
      setPhase("out");
 
      setTimeout(() => {
        setIndex(nextIndex.current);
        setPhase("in");
      }, 520);
    }, INTERVAL);
 
    return () => clearInterval(timer);
  }, [index]);
 
  // Countdown ticker
  useEffect(() => {
    const tick = setInterval(() => {
      setCountdown(c => (c <= 1 ? 30 : c - 1));
    }, 1000);
    return () => clearInterval(tick);
  }, []);
 
  const q = QUOTES[index];
 
  return (
    <div className="col-span-1 lg:col-span-2">
      <div
        className="relative overflow-hidden rounded-xl border border-white/5"
        style={{ background: "#0d0f14", minHeight: 300 }}
      >
        {/* CRT scanlines overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 4px)",
          }}
        />
 
        {/* Moving scan beam */}
        <div className="pointer-events-none absolute left-0 right-0 h-20 animate-[scanline_4s_linear_infinite]"
          style={{ background: "linear-gradient(to bottom, transparent, rgba(76,215,246,0.04), transparent)" }}
        />
 
        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/5 px-6 py-4">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 animate-pulse rounded-full bg-secondary"
              style={{ boxShadow: "0 0 8px rgba(76,215,246,0.8)" }}
            />
            <span className="font-mono text-[11px] tracking-widest text-secondary">
              DEV_PIPELINE
            </span>
          </div>
          <span className="font-mono text-[10px] text-white/20">STANDBY_MODE</span>
        </div>
 
        {/* Quote area */}
        <div className="relative z-10 flex flex-col items-center justify-center px-8 py-12 text-center">
          <span className="mb-8 font-mono text-[10px] tracking-[0.15em] text-white/20">
            // TRANSMISSION_INTERCEPTED
          </span>
 
          {/* Quote text */}
          <p
            key={`text-${index}-${phase}`}
            className={`mb-4 max-w-xl font-serif text-lg leading-relaxed text-white/90 transition-all duration-500
              ${phase === "in"
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0"
              }`}
            style={{ fontFamily: "Georgia, serif" }}
          >
            "{q.text}"
          </p>
 
          {/* Author */}
          <p
            key={`author-${index}-${phase}`}
            className={`font-mono text-[11px] tracking-widest text-secondary transition-all duration-500 delay-75
              ${phase === "in"
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0"
              }`}
          >
            — {q.author}
          </p>
 
          {/* Dot indicators */}
          <div className="mt-8 flex gap-1.5">
            {QUOTES.map((_, i) => (
              <span
                key={i}
                className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
                style={{
                  background: i === index
                    ? "rgba(76,215,246,1)"
                    : "rgba(255,255,255,0.12)",
                }}
              />
            ))}
          </div>
        </div>
 
        {/* Bottom bar */}
        <div className="relative z-10 flex items-center gap-2 border-t border-white/5 px-6 py-3">
          <span className="font-mono text-[10px] text-white/15">SIGNAL_LOST</span>
          <span className="font-mono text-[10px] text-white/10">—</span>
          <span className="font-mono text-[10px] text-white/15">
            RETRYING IN {countdown}s
          </span>
          <span className="animate-[blink_1s_step-end_infinite] font-mono text-xs text-secondary">
            _
          </span>
        </div>
      </div>
    </div>
  );
}
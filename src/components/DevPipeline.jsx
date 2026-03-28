import { useEffect, useState } from "react";

// ─── CONFIG ────────────────────────────────────────────────────────────────
const GITHUB_USERNAME = "VivekYadav-77"; // 🔁 Replace with your username
const CACHE_KEY = "dev_pipeline_cache_v1";
const CACHE_DURATION = 24 * 60 * 60 * 1000
const ERROR_CACHE_DURATION = 2 * 60 * 60 * 1000;
// ─── DEV QUOTES ────────────────────────────────────────────────────────────
const DEV_QUOTES = [
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", author: "Martin Fowler" },
  { text: "It's not a bug – it's an undocumented feature.", author: "Anonymous" },
  { text: "The best error message is the one that never shows up.", author: "Thomas Fuchs" },
  { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
  { text: "Before software can be reusable it first has to be usable.", author: "Ralph Johnson" },
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
  { text: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson" },
  { text: "The most disastrous thing that you can ever learn is your first programming language.", author: "Alan Kay" },
  { text: "Debugging is twice as hard as writing the code in the first place.", author: "Brian Kernighan" },
];

// ─── LANGUAGE COLORS ───────────────────────────────────────────────────────
const LANG_COLORS = {
  JavaScript: "#f7df1e", TypeScript: "#3178c6", Python: "#3776ab",
  Rust: "#dea584", Go: "#00add8", Java: "#ed8b00", "C++": "#f34b7d",
  C: "#555555", Ruby: "#cc342d", Swift: "#fa7343", Kotlin: "#7f52ff",
  Dart: "#00b4ab", HTML: "#e34c26", CSS: "#563d7c", Shell: "#89e051",
};

// ─── ANIMATED QUOTES FALLBACK ──────────────────────────────────────────────
function DevQuotesFallback() {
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

// ─── REPO CARD ──────────────────────────────────────────────────────────────
function RepoCard({ repo, index }) {
  const [hovered, setHovered] = useState(false);
  const langColor = LANG_COLORS[repo.language] || "#888";
  
  const timeAgo = (() => {
    const diff = Date.now() - new Date(repo.updatedAt);
    const days = Math.floor(diff / 86400000);
    if (days === 0) return "today";
    if (days === 1) return "yesterday";
    if (days < 30) return `${days}d ago`;
    if (days < 365) return `${Math.floor(days / 30)}mo ago`;
    return `${Math.floor(days / 365)}y ago`;
  })();

  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...styles.card,
        backgroundColor: hovered ? "var(--dp-bg-card-hover)" : "var(--dp-bg-card)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "var(--dp-card-shadow-hover)" : "var(--dp-card-shadow)",
        borderColor: hovered ? "var(--dp-border-hover)" : "var(--dp-border)",
        animationDelay: `${index * 0.1}s`,
      }}
    >
      <div style={styles.cardTop}>
        <div style={styles.repoIcon}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill={hovered ? "var(--dp-accent)" : "var(--dp-text-muted)"}>
            <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"/>
          </svg>
        </div>
        <span style={{ 
          ...styles.repoName, 
          color: hovered ? "var(--dp-accent)" : "var(--dp-text-main)" 
        }}>
          {repo.name}
        </span>
        <span style={styles.timeAgo}>{timeAgo}</span>
      </div>

      {repo.description && (
        <p style={styles.repoDesc}>{repo.description}</p>
      )}

      <div style={styles.cardBottom}>
        {repo.language && (
          <div style={styles.langBadge}>
            <span style={{ ...styles.langDot, background: langColor }} />
            <span style={styles.langText}>{repo.language}</span>
          </div>
        )}
        {repo.stars > 0 && (
          <div style={styles.starBadge}>
            <span style={styles.starIcon}>★</span>
            <span style={styles.starCount}>{repo.stars}</span>
          </div>
        )}
        {repo.topics.slice(0, 2).map(t => (
          <span key={t} style={styles.topic}>{t}</span>
        ))}
      </div>

      <div style={{
        ...styles.cardGlow,
        opacity: hovered ? 1 : 0,
        background: `radial-gradient(ellipse at 50% 0%, ${langColor}18 0%, transparent 70%)`,
      }} />
    </a>
  );
}

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────
export default function DevPipeline({ isDark }) {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;

    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.isError && Date.now() - parsed.timestamp < ERROR_CACHE_DURATION) {
           setStatus("error");
           return; 
        }
        if (!parsed.isError && Date.now() - parsed.timestamp < CACHE_DURATION) {
          setRepos(parsed.data);
          setStatus(parsed.data.length === 0 ? "empty" : "success");
          return;
        } else {
          localStorage.removeItem(CACHE_KEY);
        }
      }
    } catch {
      localStorage.removeItem(CACHE_KEY);
    }

    async function fetchRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/search/repositories?q=user:${GITHUB_USERNAME}+topic:active-dev&sort=updated&per_page=6`,
          {
            headers: { Accept: "application/vnd.github+json" },
            signal: AbortSignal.timeout(8000),
          }
        );

        if (res.status === 403 || res.status === 429) {
          if (!cancelled) setStatus("error");
          return;
        }

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        if (cancelled) return;

        const clean = (data.items || []).map(r => ({
          id: r.id,
          name: r.name,
          description: r.description,
          url: r.html_url,
          language: r.language,
          topics: r.topics || [],
          updatedAt: r.updated_at,
          stars: r.stargazers_count,
        }));

        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ data: clean, timestamp: Date.now() }));
        } catch {}

        if (!cancelled) {
          setRepos(clean);
          setStatus(clean.length === 0 ? "empty" : "success");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    fetchRepos();
    return () => { cancelled = true; };
  }, []);

  const showQuotes = status === "error" || status === "loading" || status === "empty";

  return (
    <div className={`dev-pipeline-container ${isDark ? "theme-dark" : "theme-light"}`} style={styles.root}>
      {/* Dynamic CSS Variables Injection */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;600&display=swap');
        
        /* Base / Light Mode Variables */
        .dev-pipeline-container {
          --dp-bg-main: #ffffff;
          --dp-bg-header: #f8f9fa;
          --dp-bg-card: #ffffff;
          --dp-bg-card-hover: #ffffff;
          --dp-border: #e9ecef;
          --dp-border-hover: #ced4da;
          --dp-text-main: #212529;
          --dp-text-muted: #6c757d;
          --dp-accent: #059669; 
          --dp-accent-glow: 0 0 12px rgba(5, 150, 105, 0.3);
          --dp-shadow: 0 12px 32px -12px rgba(0,0,0,0.1);
          --dp-card-shadow: 0 2px 8px rgba(0,0,0,0.04);
          --dp-card-shadow-hover: 0 12px 24px rgba(0,0,0,0.08);
        }

        /* Dark Mode Overrides */
        .dev-pipeline-container.theme-dark {
          --dp-bg-main: #0a0a0a;
          --dp-bg-header: #0d0d0d;
          --dp-bg-card: #0f0f0f;
          --dp-bg-card-hover: #141414;
          --dp-border: #1f1f1f;
          --dp-border-hover: #333333;
          --dp-text-main: #e2e2e2;
          --dp-text-muted: #888888;
          --dp-accent: #00ff88;
          --dp-accent-glow: 0 0 8px #00ff88;
          --dp-shadow: 0 16px 40px -10px rgba(0,0,0,0.5);
          --dp-card-shadow: 0 4px 12px rgba(0,0,0,0.3);
          --dp-card-shadow-hover: 0 12px 32px rgba(0,0,0,0.5);
        }

        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 0 transparent; }
          50% { box-shadow: var(--dp-accent-glow); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes progressLine {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
      `}</style>

      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.headerDot} />
          <h2 style={styles.title}>Active Dev Pipeline</h2>
          <span style={styles.badge}>
            {status === "success" ? `${repos.length} repos` : "live"}
          </span>
        </div>
        <div style={styles.cacheTag}>
          {status === "success" && (
            <span style={styles.cachedLabel}>
              <span style={styles.cachedDot} />
              cached · 24h TTL
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      {showQuotes ? (
        <DevQuotesFallback />
      ) : (
        <div style={styles.grid}>
          {repos.map((repo, i) => (
            <RepoCard key={repo.id} repo={repo} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── STYLES ─────────────────────────────────────────────────────────────────
const styles = {
  root: {
    fontFamily: "'JetBrains Mono', monospace",
    background: "var(--dp-bg-main)",
    borderRadius: "16px", // Slightly softer edges for the main container
    border: "1px solid var(--dp-border)",
    overflow: "hidden",
    maxWidth: "860px",
    margin: "2.5rem auto",
    boxShadow: "var(--dp-shadow)",
    transition: "background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 20px",
    borderBottom: "1px solid var(--dp-border)",
    background: "var(--dp-bg-header)",
    transition: "background 0.3s ease, border-color 0.3s ease",
  },
  headerLeft: { display: "flex", alignItems: "center", gap: "10px" },
  headerDot: {
    width: 8, height: 8, borderRadius: "50%",
    background: "var(--dp-accent)",
    animation: "glowPulse 2s ease infinite",
    transition: "background 0.3s ease",
  },
  title: {
    margin: 0, fontSize: "13px", fontWeight: 600,
    color: "var(--dp-text-main)", letterSpacing: "0.5px",
    textTransform: "uppercase",
    transition: "color 0.3s ease",
  },
  badge: {
    fontSize: "10px", padding: "2px 8px", borderRadius: "20px",
    background: "var(--dp-bg-card)", color: "var(--dp-text-muted)", 
    border: "1px solid var(--dp-border)", letterSpacing: "0.5px",
    transition: "background 0.3s ease, color 0.3s ease, border-color 0.3s ease",
  },
  cacheTag: { display: "flex", alignItems: "center" },
  cachedLabel: {
    display: "flex", alignItems: "center", gap: "5px",
    fontSize: "10px", color: "var(--dp-text-muted)", letterSpacing: "0.5px",
    transition: "color 0.3s ease",
  },
  cachedDot: {
    width: 5, height: 5, borderRadius: "50%", background: "var(--dp-accent)", opacity: 0.5,
    transition: "background 0.3s ease",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "20px", // Proper spacing between cards
    padding: "20px", // Margins/Spacing from the main outer div
    background: "transparent", // Removed the hacky 1px border background
    transition: "background 0.3s ease",
  },
  card: {
    position: "relative",
    padding: "20px",
    borderRadius: "12px", // Distinct card borders
    border: "1px solid var(--dp-border)",
    textDecoration: "none",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    overflow: "hidden",
    cursor: "pointer",
    transition: "background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
    animation: "fadeSlideIn 0.4s ease both",
  },
  cardTop: {
    display: "flex", alignItems: "center", gap: "8px",
  },
  repoIcon: { flexShrink: 0, transition: "color 0.3s ease" },
  repoName: {
    fontSize: "14px", fontWeight: 600,
    transition: "color 0.3s ease",
    flex: 1,
    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
  },
  timeAgo: { fontSize: "10px", color: "var(--dp-text-muted)", flexShrink: 0, transition: "color 0.3s ease" },
  repoDesc: {
    margin: 0, fontSize: "12px", color: "var(--dp-text-muted)",
    lineHeight: 1.5,
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    transition: "color 0.3s ease",
  },
  cardBottom: { display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", marginTop: "auto" },
  langBadge: { display: "flex", alignItems: "center", gap: "5px" },
  langDot: { width: 8, height: 8, borderRadius: "50%", flexShrink: 0 },
  langText: { fontSize: "11px", color: "var(--dp-text-muted)", transition: "color 0.3s ease" },
  starBadge: { display: "flex", alignItems: "center", gap: "3px" },
  starIcon: { fontSize: "11px", color: "var(--dp-text-muted)", transition: "color 0.3s ease" },
  starCount: { fontSize: "11px", color: "var(--dp-text-muted)", transition: "color 0.3s ease" },
  topic: {
    fontSize: "10px", padding: "2px 7px", borderRadius: "4px",
    background: "var(--dp-bg-header)", color: "var(--dp-text-muted)", border: "1px solid var(--dp-border)",
    transition: "background 0.3s ease, color 0.3s ease, border-color 0.3s ease",
  },
  cardGlow: {
    position: "absolute", inset: 0, pointerEvents: "none",
    transition: "opacity 0.3s ease",
  },

  quotesWrapper: {
    background: "var(--dp-bg-main)",
    transition: "background 0.3s ease",
  },
  progressTrack: {
    height: "2px",
    background: "var(--dp-border)",
    overflow: "hidden",
    transition: "background 0.3s ease",
  },
  progressBar: {
    height: "100%",
    background: "var(--dp-accent)",
    transformOrigin: "left center",
    animation: "progressLine 5.6s linear forwards",
    transition: "background 0.3s ease",
  },
  quoteArea: {
    padding: "44px 40px 32px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    minHeight: "160px",
  },
  quoteNum: {
    fontSize: "10px",
    color: "var(--dp-text-muted)",
    letterSpacing: "2px",
    fontFamily: "'JetBrains Mono', monospace",
    transition: "color 0.3s ease",
  },
  quoteBlock: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  quoteText: {
    margin: 0,
    fontSize: "17px",
    fontFamily: "'Space Grotesk', sans-serif",
    fontWeight: 400,
    color: "var(--dp-text-main)",
    lineHeight: 1.65,
    letterSpacing: "-0.2px",
    maxWidth: "600px",
    transition: "color 0.3s ease",
  },
  authorName: {
    fontSize: "11px",
    color: "var(--dp-text-muted)",
    letterSpacing: "0.5px",
    fontFamily: "'JetBrains Mono', monospace",
    transition: "color 0.3s ease",
  },
  dotsNav: {
    display: "flex", gap: "6px", alignItems: "center",
  },
  navDot: {
    width: 6, height: 6, borderRadius: "50%",
    transition: "background 0.4s ease, transform 0.3s ease",
  },
  statusFooter: {
    display: "flex", alignItems: "center", gap: "10px",
    padding: "12px 40px",
    borderTop: "1px solid var(--dp-border)",
    background: "var(--dp-bg-header)",
    transition: "background 0.3s ease, border-color 0.3s ease",
  },
  spinnerRing: {
    width: 12, height: 12, borderRadius: "50%",
    border: "1.5px solid var(--dp-border)",
    borderTopColor: "var(--dp-text-muted)",
    animation: "spin 0.8s linear infinite",
    flexShrink: 0,
    transition: "border-color 0.3s ease",
  },
  statusText: {
    fontSize: "11px", color: "var(--dp-text-muted)",
    letterSpacing: "0.3px", fontFamily: "'JetBrains Mono', monospace",
    transition: "color 0.3s ease",
  },
};
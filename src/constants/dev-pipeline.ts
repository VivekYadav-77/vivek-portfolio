// ─── CONFIG ────────────────────────────────────────────────────────────────
export const GITHUB_USERNAME = "VivekYadav-77"; // 🔁 Replace with your username
export const CACHE_KEY = "dev_pipeline_cache_v1";
export const CACHE_DURATION = 24 * 60 * 60 * 1000;
export const ERROR_CACHE_DURATION = 2 * 60 * 60 * 1000;

// ─── DEV QUOTES ────────────────────────────────────────────────────────────
export const DEV_QUOTES = [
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
export const LANG_COLORS = {
  JavaScript: "#f7df1e", TypeScript: "#3178c6", Python: "#3776ab",
  Rust: "#dea584", Go: "#00add8", Java: "#ed8b00", "C++": "#f34b7d",
  C: "#555555", Ruby: "#cc342d", Swift: "#fa7343", Kotlin: "#7f52ff",
  Dart: "#00b4ab", HTML: "#e34c26", CSS: "#563d7c", Shell: "#89e051",
};

// ─── STYLES ─────────────────────────────────────────────────────────────────
export const styles = {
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

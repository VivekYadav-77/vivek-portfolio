"use client";
import { useEffect, useState } from "react";
import { GITHUB_USERNAME, CACHE_KEY, CACHE_DURATION, ERROR_CACHE_DURATION, styles } from '@/constants/dev-pipeline';
import DevQuotesFallback from '@/components/portfolio/DevQuotesFallback';
import RepoCard from '@/components/portfolio/RepoCard';

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────
export default function DevPipeline({ isDark }: any) {
  const [repos, setRepos] = useState<any[]>([]);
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

        const clean = (data.items || []).map((r: any) => ({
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
        <DevQuotesFallback status={status} />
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

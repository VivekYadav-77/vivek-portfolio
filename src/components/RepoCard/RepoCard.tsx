"use client";
import { useState } from "react";
import { LANG_COLORS, styles } from '../../constants/dev-pipeline';

// ─── REPO CARD ──────────────────────────────────────────────────────────────
export default function RepoCard({ repo, index }: any) {
  const [hovered, setHovered] = useState(false);
  const langColor = LANG_COLORS[repo.language as keyof typeof LANG_COLORS] || "#888";
  
  const timeAgo = (() => {
    const diff = Date.now() - new Date(repo.updatedAt).getTime();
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
      } as any}
    >
      <div style={styles.cardTop as any}>
        <div style={styles.repoIcon as any}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill={hovered ? "var(--dp-accent)" : "var(--dp-text-muted)"}>
            <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"/>
          </svg>
        </div>
        <span style={{ 
          ...styles.repoName, 
          color: hovered ? "var(--dp-accent)" : "var(--dp-text-main)" 
        } as any}>
          {repo.name}
        </span>
        <span style={styles.timeAgo as any}>{timeAgo}</span>
      </div>

      {repo.description && (
        <p style={styles.repoDesc as any}>{repo.description}</p>
      )}

      <div style={styles.cardBottom as any}>
        {repo.language && (
          <div style={styles.langBadge as any}>
            <span style={{ ...styles.langDot, background: langColor } as any} />
            <span style={styles.langText as any}>{repo.language}</span>
          </div>
        )}
        {repo.stars > 0 && (
          <div style={styles.starBadge as any}>
            <span style={styles.starIcon as any}>★</span>
            <span style={styles.starCount as any}>{repo.stars}</span>
          </div>
        )}
        {repo.topics.slice(0, 2).map((t: any) => (
          <span key={t} style={styles.topic as any}>{t}</span>
        ))}
      </div>

      <div style={{
        ...styles.cardGlow,
        opacity: hovered ? 1 : 0,
        background: `radial-gradient(ellipse at 50% 0%, ${langColor}18 0%, transparent 70%)`,
      } as any} />
    </a>
  );
}

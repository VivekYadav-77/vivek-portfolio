import { connectDB } from "@/lib/db/connection";
import {
  Project,
  Certificate,
  TechStack,
  Education,
  Experience,
  Achievement,
} from "@/lib/db/models";
import ClientDecorations from "./ClientDecorations";
import ScrambleText from "@/components/ScrambleText/ScrambleText";

export const dynamic = "force-dynamic";

const STAT_META = [
  { name: "Projects",     icon: "precision_manufacturing", link: "/admin/projects",      sticker: "BIONICS",   stickerColor: "bg-[var(--color-admin-mint)]", glowClass: "card-glow-mint" },
  { name: "Certificates", icon: "workspace_premium",       link: "/admin/certificates",  sticker: "VERIFIED",  stickerColor: "bg-[var(--color-admin-yellow)]", glowClass: "card-glow-yellow" },
  { name: "Tech Stack",   icon: "psychology",              link: "/admin/techstack",      sticker: "ORCHARD",   stickerColor: "bg-[var(--color-admin-pink)]", glowClass: "card-glow-pink" },
  { name: "Education",    icon: "school",                  link: "/admin/education",      sticker: "GROWTH",    stickerColor: "bg-[var(--color-admin-mint)]", glowClass: "card-glow-mint" },
  { name: "Experience",   icon: "timeline",                link: "/admin/experience",     sticker: "TIMELINE",  stickerColor: "bg-[var(--color-admin-yellow)]", glowClass: "card-glow-yellow" },
  { name: "Achievements", icon: "emoji_events",            link: "/admin/achievements",   sticker: "TROPHIES",  stickerColor: "bg-[var(--color-admin-pink)]", glowClass: "card-glow-pink" },
];

export default async function AdminDashboard() {
  await connectDB();

  const [
    projectsCount,
    certificatesCount,
    techStackCount,
    educationCount,
    experienceCount,
    achievementsCount,
  ] = await Promise.all([
    Project.countDocuments(),
    Certificate.countDocuments(),
    TechStack.countDocuments(),
    Education.countDocuments(),
    Experience.countDocuments(),
    Achievement.countDocuments(),
  ]);

  const counts = [projectsCount, certificatesCount, techStackCount, educationCount, experienceCount, achievementsCount];

  return (
    <div className="relative">
      <ClientDecorations />

      {/* ── Hero Card — spans 2 cols with cyborg bird ──── */}
      <div className="admin-card p-8 mb-8 relative overflow-hidden sway-animation animate-[pop-in_0.4s_ease-out_forwards]" style={{ animationDuration: "6s" }}>
        <div className="tape-accent top-[-5px] right-[40px] rotate-[-5deg]"></div>
        <div className="tape-accent bottom-[10px] left-[-15px] rotate-[85deg]"></div>
        {/* Cyborg Bird — floating decoration */}
        <img
          src="/images/admin/cyborg-bird.png"
          alt="Cyborg Bird"
          className="absolute -top-10 -right-6 w-44 h-44 rotate-12 drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:scale-110 transition-transform cursor-pointer float-animation parallax-sticker z-10"
          data-speed="0.05"
        />

        {/* Sticker label */}
        <div className="sticker-rotate-left inline-block bg-[var(--color-admin-secondary)] text-white px-4 py-1 border-2 border-black admin-label-bold text-xs mb-4">
          CRITICAL SYSTEMS
        </div>

        <h2 className="admin-heading-xl mb-4 glitch-hover inline-block">
          <ScrambleText text="Primary Ecosystem" />
        </h2>
        <p className="admin-body-lg max-w-md text-[var(--color-admin-muted)]">
          Core bionic monitoring system. All nodes operational. Managing {counts.reduce((a, b) => a + b, 0)} data entries across {counts.length} subsystems.
        </p>

        <div className="mt-8 flex gap-4">
          <span className="p-2 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] neo-shadow-xs admin-label-bold">v4.2.0</span>
          <span className="p-2 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] neo-shadow-xs admin-label-bold text-[var(--color-admin-primary)]">ONLINE</span>
        </div>
      </div>

      {/* ── Stat Cards — Bento Grid ────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--spacing-admin-gutter)]">
        {STAT_META.map((stat, index) => (
          <a
            key={stat.name}
            href={stat.link}
            className={`admin-card group overflow-hidden relative flex flex-col sway-animation ${stat.glowClass} animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards] ${index % 3 === 0 ? "digital-moss" : ""}`}
            style={{ animationDelay: `${index * 0.1}s`, opacity: 0, animationDuration: `${4 + index * 0.3}s` }}
          >
            {index % 2 === 0 && <div className="tape-accent top-[-5px] left-[20px] rotate-[2deg] opacity-50"></div>}
            {/* Card Header with icon + sticker */}
            <div className="flex justify-between items-start p-5">
              <div className="admin-icon-frame parallax-sticker" data-speed={index % 2 === 0 ? "0.03" : "-0.02"}>
                <span className="material-symbols-outlined text-[28px]">{stat.icon}</span>
              </div>
              <div className={`sticker-rotate-right ${stat.stickerColor} text-black px-3 py-1 border-2 border-black admin-label-bold text-[0.65rem]`}>
                {stat.sticker}
              </div>
            </div>

            {/* Card Body */}
            <div className="px-5 pb-2">
              <h4 className="admin-heading-md mb-1">{stat.name}</h4>
            </div>

            {/* Card Footer */}
            <div className="mt-auto px-5 py-4 border-t-2 border-[var(--color-admin-border)] flex justify-between items-center">
              <span className="admin-heading-xl tracking-tighter">
                {counts[index].toString().padStart(2, "0")}
              </span>
              <span className="material-symbols-outlined text-2xl opacity-60 group-hover:opacity-100 group-hover:text-[var(--color-admin-pink)] transition-all group-hover:translate-x-1">
                arrow_forward
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* ── System Connectivity Card — full width ──────── */}
      <div id="connectivity-section" className="admin-card digital-moss p-8 mt-8 relative overflow-hidden min-h-[450px] sway-animation" style={{ animationDuration: "8s", animationDelay: "-2s" }}>
        <h3 className="admin-heading-lg mb-8 glitch-hover inline-block relative z-10">
          <ScrambleText text="System Connectivity" />
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 z-10 relative">
          {[
            { label: "NODE_ALPHA", value: `${projectsCount + certificatesCount} SYNCED`, color: "text-[var(--color-admin-secondary)]" },
            { label: "NODE_BETA",  value: `${techStackCount + educationCount} ACTIVE`,  color: "text-[var(--color-admin-primary)]" },
            { label: "NODE_GAMMA", value: `${experienceCount} LOGS`,         color: "text-[var(--color-admin-tertiary)]" },
            { label: "ROOT_NODE",  value: "STABLE",                          color: "admin-heading-md" },
          ].map((node, i) => (
            <div key={node.label} className="p-4 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-surface-container)] text-center neo-shadow-xs sway-animation" style={{ animationDuration: `${3.5 + i * 0.3}s`, animationDelay: `${-i * 0.5}s` }}>
              <p className="admin-label-bold mb-2">{node.label}</p>
              <span className={`admin-heading-md ${node.color}`}>{node.value}</span>
            </div>
          ))}
        </div>

        {/* Hanging Frames Mock */}
        <div className="absolute bottom-20 left-10 flex gap-12 pointer-events-none z-10">
          <div className="w-16 h-20 border-2 border-black bg-white sway-animation" style={{ animationDelay: "-0.7s", animationDuration: "3s" }}></div>
          <div className="w-20 h-16 border-2 border-black bg-[var(--color-admin-pink)] sway-animation" style={{ animationDelay: "-1.5s", animationDuration: "3.5s" }}></div>
          <div className="w-12 h-12 border-2 border-black bg-[var(--color-admin-yellow)] sway-animation" style={{ animationDelay: "-2.2s", animationDuration: "2.8s" }}></div>
        </div>

        {/* Digital Tree — bottom-right decoration */}
        <img
          src="/images/admin/digital-tree.png"
          alt=""
          className="absolute bottom-0 right-0 w-3/4 md:w-1/2 object-contain translate-y-12 translate-x-12 opacity-80 z-0 tree-draw-effect pointer-events-none"
        />
      </div>

      {/* ── Floating Sticker Label ─────────────────────── */}
      <div className="fixed bottom-8 right-24 pointer-events-none z-0">
        <div className="sticker-rotate-right bg-[var(--color-admin-yellow)] border-2 border-black p-2 admin-label-bold text-xs neo-shadow-xs text-black">
          SYSTEM STATUS: OPTIMAL
        </div>
      </div>
    </div>
  );
}

import { connectDB } from "@/lib/db/connection";
import {
  Project,
  Certificate,
  TechStack,
  Education,
  Experience,
  Achievement,
} from "@/lib/db/models";
import ScrambleText from "@/components/ScrambleText/ScrambleText";
import ParticleCanvas from "@/components/Admin/ParticleCanvas";
import ClientDecorations from "./ClientDecorations";

export const dynamic = "force-dynamic";

const STAT_META = [
  { 
    name: "Projects",     
    icon: "precision_manufacturing", 
    link: "/admin/projects",      
    sticker: "BIONICS",   
    color: "bg-[var(--color-admin-mint)]", 
    hoverBorder: "group-hover:border-[var(--color-admin-mint)]",
    description: "Managing the neural interface for bionic controllers."
  },
  { 
    name: "Certificates", 
    icon: "workspace_premium",       
    link: "/admin/certificates",  
    sticker: "VERIFIED",  
    color: "bg-[var(--color-admin-yellow)]", 
    hoverBorder: "group-hover:border-[var(--color-admin-yellow)]",
    description: "Official habitat telemetry and clearance logs."
  },
  { 
    name: "Tech Stack",   
    icon: "psychology",              
    link: "/admin/techstack",      
    sticker: "ORCHARD",   
    color: "bg-[var(--color-admin-pink)]", 
    hoverBorder: "group-hover:border-[var(--color-admin-pink)]",
    description: "Advanced migration patterns and algorithms."
  },
  { 
    name: "Education",    
    icon: "school",                  
    link: "/admin/education",      
    sticker: "GROWTH",    
    color: "bg-[var(--color-admin-mint)]", 
    hoverBorder: "group-hover:border-[var(--color-admin-mint)]",
    description: "Foundational neural training and conditioning."
  },
  { 
    name: "Experience",   
    icon: "timeline",                
    link: "/admin/experience",     
    sticker: "TIMELINE",  
    color: "bg-[var(--color-admin-yellow)]", 
    hoverBorder: "group-hover:border-[var(--color-admin-yellow)]",
    description: "Historical data processing and deployments."
  },
  { 
    name: "Achievements", 
    icon: "emoji_events",            
    link: "/admin/achievements",   
    sticker: "TROPHIES",  
    color: "bg-[var(--color-admin-pink)]", 
    hoverBorder: "group-hover:border-[var(--color-admin-pink)]",
    description: "Milestones and major system optimizations."
  },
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
  const totalNodes = counts.reduce((a, b) => a + b, 0);

  return (
    <div className="relative min-h-screen pb-12">
      <ClientDecorations />
      
      {/* ── Header Hero Section ────────────────────────────── */}
      <section className="mb-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--spacing-admin-gutter)]">
          
          {/* Left: Title & Command Center Metrics */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div>
              <h2 className="font-display-lg text-[clamp(3rem,8vw,5rem)] leading-none uppercase glitch-hover mb-4">
                <ScrambleText text="System Overview" />
              </h2>
              <div className="flex items-center gap-4">
                <span className="bg-[var(--color-admin-text)] text-[var(--color-admin-mint)] px-3 py-1 text-sm font-bold border-2 border-[var(--color-admin-border)]">CORE_INFRA_V1.2</span>
                <p className="admin-body-lg text-[var(--color-admin-muted)]">Manage your bionic infrastructure and organic deployments.</p>
              </div>
            </div>

            {/* Command Center Dashboard Architecture */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="admin-card p-4 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-admin-pink)]"></div>
                <div className="flex justify-between items-center mb-4">
                  <span className="admin-label-bold text-xs uppercase opacity-60">Neural Load</span>
                  <span className="material-symbols-outlined text-[var(--color-admin-pink)]">bolt</span>
                </div>
                <div className="text-4xl admin-heading-md mb-2">42.8%</div>
                <div className="h-4 w-full bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] overflow-hidden">
                  <div className="h-full bg-[var(--color-admin-pink)] w-[42.8%] animate-[pulse-slow_2s_infinite]"></div>
                </div>
              </div>

              <div className="admin-card p-4 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-admin-mint)]"></div>
                <div className="flex justify-between items-center mb-4">
                  <span className="admin-label-bold text-xs uppercase opacity-60">Uptime</span>
                  <span className="material-symbols-outlined text-[var(--color-admin-mint)]">check_circle</span>
                </div>
                <div className="text-4xl admin-heading-md mb-2">99.9%</div>
                <div className="h-4 w-full bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] overflow-hidden">
                  <div className="h-full bg-[var(--color-admin-mint)] w-[99.9%]"></div>
                </div>
              </div>

              <div className="admin-card p-4 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-admin-yellow)]"></div>
                <div className="flex justify-between items-center mb-4">
                  <span className="admin-label-bold text-xs uppercase opacity-60">Active Nodes</span>
                  <span className="material-symbols-outlined text-[var(--color-admin-yellow)]">hub</span>
                </div>
                <div className="text-4xl admin-heading-md mb-2">{totalNodes}</div>
                <div className="flex gap-1 mt-2">
                  <div className="w-full h-2 bg-[var(--color-admin-border)]"></div>
                  <div className="w-full h-2 bg-[var(--color-admin-border)]"></div>
                  <div className="w-full h-2 bg-[var(--color-admin-border)] opacity-20"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Quick Specs */}
          <div className="lg:col-span-4 flex">
            <div className="admin-border bg-[var(--color-admin-primary-container)] p-6 neo-shadow relative w-full flex flex-col text-[#000]">
              <div className="tape-accent -top-3 -right-2 rotate-12 bg-black/10 border-black/20"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-black flex items-center justify-center -rotate-6 text-white font-bold text-xs p-2 text-center border-2 border-white z-10">
                SYSTEM<br/>STABLE
              </div>
              
              <h3 className="admin-heading-md uppercase mb-4 border-b-2 border-black pb-2 flex items-center gap-2">
                <span className="material-symbols-outlined">settings_system_daydream</span>
                System Specs
              </h3>
              
              <div className="space-y-4 admin-body-md flex-grow">
                <div className="flex justify-between border-b border-black/20 pb-1">
                  <span className="font-bold uppercase">Total Models</span>
                  <span>6</span>
                </div>
                <div className="flex justify-between border-b border-black/20 pb-1">
                  <span className="font-bold uppercase">Main Core</span>
                  <span>Next.js/React</span>
                </div>
                <div className="flex justify-between border-b border-black/20 pb-1">
                  <span className="font-bold uppercase">Database</span>
                  <span>MongoDB</span>
                </div>
                <div className="flex justify-between border-b border-black/20 pb-1">
                  <span className="font-bold uppercase">Auth Layer</span>
                  <span>JWT/Cookies</span>
                </div>
              </div>
              
              <div className="mt-6 pt-4">
                <a href="/" target="_blank" className="block text-center w-full bg-black text-[var(--color-admin-mint)] py-3 admin-heading-md uppercase hover:bg-[var(--color-admin-pink)] transition-colors btn-hard-push border-2 border-black neo-shadow-sm">
                  VIEW_PUBLIC_SITE
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── System Components Grid ─────────────────────────── */}
      <section className="mb-12 relative z-10">
        <div className="flex justify-between items-end mb-8">
          <h3 className="admin-heading-lg uppercase border-l-8 border-[var(--color-admin-pink)] pl-4">System Components</h3>
          <a href="/admin/siteconfig" className="admin-btn admin-btn-yellow neo-shadow transition-all btn-hard-push hidden sm:flex">
            SETTINGS
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--spacing-admin-gutter)]">
          {STAT_META.map((stat, index) => (
            <a 
              key={stat.name} 
              href={stat.link}
              className="admin-card p-6 transition-all flex flex-col group relative hover:-translate-y-2 animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]"
              style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
            >
              <div className={`absolute -top-3 -right-3 ${stat.color} text-black border-2 border-black px-2 py-1 admin-label-bold text-[10px] rotate-12 z-20`}>
                {stat.sticker}
              </div>
              
              <div className={`w-16 h-16 admin-border bg-[var(--color-admin-surface-container)] mb-6 neo-shadow-sm flex items-center justify-center overflow-hidden transition-colors ${stat.hoverBorder}`}>
                <span className="material-symbols-outlined text-3xl group-hover:scale-125 transition-transform group-hover:text-[var(--color-admin-primary)]">
                  {stat.icon}
                </span>
              </div>
              
              <h4 className="admin-heading-md uppercase mb-2">{stat.name}</h4>
              <p className="admin-body-md opacity-80 flex-grow">{stat.description}</p>
              
              <div className="mt-6 pt-4 border-t-2 border-[var(--color-admin-border)] flex justify-between items-center admin-label-bold">
                <span>{counts[index]} ENTRIES</span>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── Connectivity & Integrated Visuals Section ──────── */}
      <section className="relative z-10">
        <div className="admin-card p-8 relative overflow-hidden flex flex-col min-h-[500px]">
          {/* Canvas Component for particles */}
          <ParticleCanvas />
          
          <div className="relative z-20 flex flex-col h-full">
            <h3 className="admin-heading-lg text-3xl md:text-5xl uppercase mb-12 glitch-hover inline-block w-fit bg-[var(--color-admin-surface)] px-2">
              System Connectivity
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              {[
                { label: "NODE_ALPHA", sync: "88% SYNC", color: "text-[var(--color-admin-pink)]", sub: `${projectsCount + certificatesCount} ITEMS` },
                { label: "NODE_BETA", sync: "100% SYNC", color: "text-[var(--color-admin-mint)]", sub: `${techStackCount + educationCount} ITEMS` },
                { label: "NODE_GAMMA", sync: "42% SYNC", color: "text-[var(--color-admin-yellow)]", sub: `${experienceCount} ITEMS` },
                { label: "ROOT_NODE", sync: "STABLE", color: "text-[var(--color-admin-text)]", sub: "ONLINE" },
              ].map((node) => (
                <div key={node.label} className="backdrop-blur-md bg-[var(--color-admin-surface)]/80 border-2 border-[var(--color-admin-border)] p-4 text-center neo-shadow hover:scale-105 transition-transform cursor-help">
                  <p className="admin-label-bold mb-2">{node.label}</p>
                  <span className={`font-headline-md ${node.color}`}>{node.sync}</span>
                  <div className="text-[10px] admin-label-bold mt-2 opacity-60">{node.sub}</div>
                </div>
              ))}
            </div>

            {/* Integrated Visuals: Digital Tree & Bird */}
            <div className="mt-auto relative w-full h-[300px] pointer-events-none">
              <img 
                src="/images/admin/digital-tree.png" 
                alt="Digital Tree" 
                className="absolute bottom-0 right-0 h-full w-auto object-contain z-10 translate-y-8 translate-x-8 opacity-80"
              />
              
              <div className="absolute bottom-40 right-1/4 w-24 h-32 border-2 border-black bg-[var(--color-admin-surface)] neo-shadow-sm hanging-frame z-20 p-2 hidden md:block sway-animation" style={{ animationDelay: "-0.5s" }}>
                <div className="w-full h-2/3 bg-[var(--color-admin-surface-container)] border border-black mb-1"></div>
                <div className="h-1 w-full bg-black mb-1"></div>
                <div className="h-1 w-2/3 bg-black/20"></div>
              </div>
              
              <div className="absolute top-0 right-1/4 z-30 float-animation pointer-events-auto">
                <img 
                  src="/images/admin/cyborg-bird.png" 
                  alt="Cyborg Bird" 
                  className="w-40 h-40 object-contain drop-shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:scale-110 transition-transform cursor-pointer"
                />
                <div className="absolute -bottom-4 -left-8 bg-white text-black border-2 border-black px-4 py-1 font-bold text-xs -rotate-6 neo-shadow-sm">ID: BIRD_07</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Decorative Bottom Tag ──────────────────────────── */}
      <div className="fixed bottom-10 left-[40px] pointer-events-none z-50 hidden lg:block">
        <div className="bg-[var(--color-admin-yellow)] text-black border-2 border-black p-2 admin-label-bold text-xs neo-shadow-sm flex items-center gap-2 -rotate-2">
          <span className="w-3 h-3 bg-black animate-[pulse_2s_infinite] rounded-full border border-black"></span>
          SYNCED WITH DIGITAL FOREST v4.2
        </div>
      </div>
    </div>
  );
}

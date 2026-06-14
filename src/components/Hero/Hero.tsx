import { IOwnerInfo } from "@/types";
import { getDownloadUrl } from "@/utils/helpers";

interface HeroProps {
  owner: IOwnerInfo;
  resumeUrl?: string;
}

export default function Hero({ owner, resumeUrl }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-8 md:px-24 overflow-hidden pt-32 lg:pt-24" id="home">
      
      {/* Background Marquee */}
      <div className="absolute inset-0 z-0 flex flex-col justify-center opacity-20 pointer-events-none select-none">
        <div className="marquee-container -rotate-12 scale-150">
          <div className="marquee-content font-headline text-on-surface text-9xl uppercase tracking-tighter">
            REACT NODE.JS JAVA KUBERNETES WEBRTC DOCKER REDIS NEXT.JS TYPESCRIPT AWS CI/CD MONGO DB SCALE REACT NODE.JS JAVA KUBERNETES WEBRTC DOCKER REDIS NEXT.JS TYPESCRIPT AWS CI/CD MONGO DB SCALE
          </div>
        </div>
        <div className="marquee-container -rotate-12 scale-150 mt-12">
          <div className="marquee-content font-headline text-on-surface text-9xl uppercase tracking-tighter" style={{ animationDirection: 'reverse' }}>
            FULL-STACK DISTRIBUTED REAL-TIME ARCHITECTURE MICROSERVICES BACKEND UI ENGINEER FULL-STACK DISTRIBUTED REAL-TIME ARCHITECTURE MICROSERVICES BACKEND UI ENGINEER
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-[100rem] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-16 lg:gap-32">
        
        {/* Left Side: Name and Terminal */}
        <div className="flex-1">
          <h1 className="font-headline font-black text-[clamp(2.5rem,11vw,10rem)] md:text-[clamp(4rem,10vw,10rem)] leading-[0.85] tracking-tighter text-on-surface mb-4 select-none relative z-20 uppercase">
            {owner.name}
          </h1>
          
          <h2 className="font-body text-xl md:text-2xl text-on-surface font-semibold mb-8 max-w-xl leading-relaxed relative z-20">
            Full-Stack Software Engineer building high-performance React applications and robust Node.js microservices.
          </h2>

          <div className="flex flex-col gap-6 mb-10 relative z-20">
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary/90 px-8 py-3.5 rounded-full font-bold transition-all shadow-lg hover:shadow-primary/25 hover:-translate-y-1"
              >
                Contact Me
              </a>
              {resumeUrl && (
                <a 
                  href={getDownloadUrl(resumeUrl)} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-primary text-primary hover:bg-primary/10 px-8 py-3.5 rounded-full font-bold transition-all hover:-translate-y-1"
                >
                  <span className="material-symbols-outlined text-xl">download</span>
                  Download Resume
                </a>
              )}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {owner.github && (
                <a href={owner.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-high hover:bg-primary hover:text-on-primary transition-colors text-xl" title="GitHub">
                  <i className="devicon-github-original"></i>
                </a>
              )}
              {owner.linkedin && (
                <a href={owner.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-high hover:bg-primary hover:text-on-primary transition-colors text-xl" title="LinkedIn">
                  <i className="devicon-linkedin-plain"></i>
                </a>
              )}
              {owner.email && (
                <a href={`mailto:${owner.email}`} className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-high hover:bg-primary hover:text-on-primary transition-colors text-xl" title="Email">
                  <span className="material-symbols-outlined text-xl">mail</span>
                </a>
              )}
            </div>
          </div>

          <div className="w-full max-w-2xl bg-surface-container-lowest border border-outline/20 p-6 shadow-2xl relative overflow-hidden backdrop-blur-md">
            <div className="scanline absolute inset-0 pointer-events-none opacity-20"></div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="ml-4 font-label text-[10px] text-on-surface-variant tracking-widest uppercase">system_operator@{owner.name.toLowerCase().replace(' ', '')}:~$ status --active</span>
            </div>
            <div className="font-label text-secondary leading-relaxed tracking-wide">
              <span className="text-primary">&gt;</span> status: Open to full-time roles
              <br />
              <span className="text-primary">&gt;</span> core_stack: [TypeScript, Next.js, Node.js, AWS]
              <br />
              <span className="text-primary">&gt;</span> latest_commit: &quot;feat(admin): sync custom tech stacks&quot;
              <br />
              <span className="animate-cursor-blink">_</span>
            </div>
          </div>
        </div>

        {/* Right Side: Thematic Profile Image HUD */}
        <div className="relative w-full md:w-[450px] lg:w-[600px] aspect-[4/5] mt-12 md:mt-0 flex items-center justify-center p-4 shrink-0">
          
          {/* Sci-Fi HUD Corner Brackets */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-primary/40 opacity-70"></div>
          <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-primary/40 opacity-70"></div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-primary/40 opacity-70"></div>
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-primary/40 opacity-70"></div>

          {/* Main Image Wrapper */}
          <div className="relative w-full h-full overflow-hidden bg-black/50 shadow-2xl group border border-primary/10">
            
            <img
              src={owner.avatarUrl || "/images/VYimage.jpeg"} 
              alt={owner.name}
              className="w-full h-full object-cover object-top grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-out"
            />

            {/* Texture Overlays */}
            <div className="absolute inset-0 z-10 mix-blend-overlay opacity-40 pointer-events-none transition-opacity duration-700 group-hover:opacity-10">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            </div>

            {/* Static Scanline Accent */}
            <div className="absolute top-1/4 left-0 w-full h-[1px] bg-primary/30 shadow-[0_0_10px_rgba(129,140,248,0.5)] z-20 pointer-events-none"></div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-background via-background/80 to-transparent z-10 pointer-events-none"></div>

            {/* Thematic System Text */}
            <div className="absolute bottom-4 left-4 z-20 font-mono text-[9px] md:text-[10px] text-primary/70 whitespace-pre flex flex-col gap-1 tracking-widest pointer-events-none">
              <span>SYS.OP: {owner.name.toUpperCase()}</span>
              <span>ROLE: {owner.role.toUpperCase()}</span>
              <span>NODE_01: {owner.location.toUpperCase()} [ACTIVE]</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

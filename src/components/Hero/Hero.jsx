import VYimage from '../../assests/VYimage.jpeg'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-8 md:px-24 overflow-hidden pt-20" id="terminal">
      
      {/* Background Marquee */}
      <div className="absolute inset-0 z-0 flex flex-col justify-center opacity-20 pointer-events-none select-none">
        <div className="marquee-container -rotate-12 scale-150">
          <div className="marquee-content font-headline text-black dark:text-white text-9xl uppercase tracking-tighter">
            REACT NODE.JS JAVA KUBERNETES WEBRTC DOCKER REDIS NEXT.JS TYPESCRIPT AWS CI/CD MONGO DB SCALE REACT NODE.JS JAVA KUBERNETES WEBRTC DOCKER REDIS NEXT.JS TYPESCRIPT AWS CI/CD MONGO DB SCALE
          </div>
        </div>
        <div className="marquee-container -rotate-12 scale-150 mt-12">
          <div className="marquee-content font-headline text-black dark:text-white text-9xl uppercase tracking-tighter" style={{ animationDirection: 'reverse' }}>
            FULL-STACK DISTRIBUTED REAL-TIME ARCHITECTURE MICROSERVICES BACKEND UI ENGINEER FULL-STACK DISTRIBUTED REAL-TIME ARCHITECTURE MICROSERVICES BACKEND UI ENGINEER
          </div>
        </div>
      </div>

      {/* THE FIX: 
        1. Changed max-w-7xl to max-w-[100rem] to make the invisible box wider (1600px instead of 1280px).
        2. Added lg:gap-32 to force a massive, clean gap between the text and the image.
      */}
      <div className="relative z-10 w-full max-w-[100rem] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-16 lg:gap-32">
        
        {/* Left Side: Name and Terminal */}
        <div className="flex-1">
          <h1 className="font-headline font-black text-[12vw] leading-[0.85] tracking-tighter text-slate-900 dark:text-white mb-8 select-none relative z-20">
            VIVEK <br />YADAV
          </h1>
          <div className="w-full max-w-2xl bg-surface-container-lowest border border-outline-variant/20 p-6 shadow-2xl relative overflow-hidden backdrop-blur-md">
            <div className="scanline absolute inset-0 pointer-events-none opacity-20"></div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-error rounded-full"></div>
              <div className="w-3 h-3 bg-tertiary rounded-full"></div>
              <div className="w-3 h-3 bg-secondary rounded-full"></div>
              <span className="ml-4 font-label text-[10px] text-outline tracking-widest uppercase">system_operator@vivekyadav:~$ status --active</span>
            </div>
            <div className="font-label text-secondary leading-relaxed tracking-wide">
              <span className="text-primary">&gt;</span> Initializing scalable microservices and full-stack architectures...
              <br />
              <span className="text-primary">&gt;</span> System performance and high-availability protocols engaged.
              <br />
              <span className="text-primary">&gt;</span> Fault-tolerant infrastructure deployed.
              <br />
              <span className="animate-pulse">_</span>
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
          <div className="relative w-full h-full overflow-hidden bg-slate-900/50 shadow-2xl group border border-primary/10">
            
            <img
              src={VYimage} 
              alt="Vivek Yadav"
              className="w-full h-full object-cover object-top grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-out"
            />

            {/* Texture Overlays to make it blend with the background */}
            <div className="absolute inset-0 z-10 mix-blend-overlay opacity-40 pointer-events-none transition-opacity duration-700 group-hover:opacity-10">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            </div>

            {/* Static Scanline Accent */}
            <div className="absolute top-1/4 left-0 w-full h-[1px] bg-primary/30 shadow-[0_0_10px_rgba(var(--primary),0.5)] z-20 pointer-events-none"></div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-background via-background/80 to-transparent z-10 pointer-events-none"></div>

            {/* Thematic System Text overlaid on the image */}
            <div className="absolute bottom-4 left-4 z-20 font-mono text-[9px] md:text-[10px] text-primary/70 whitespace-pre flex flex-col gap-1 tracking-widest pointer-events-none">
              <span>SYS.OP: V_YADAV</span>
              <span>NODE_01: CODEX_ENV [ACTIVE]</span>
              <span>NODE_02: SHORTLY_RT [STABLE]</span>
              <span>MEM_ALLOC: JAVA_FOUNDRY</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

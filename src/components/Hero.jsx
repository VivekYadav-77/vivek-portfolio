export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-start px-8 md:px-24 overflow-hidden pt-20" id="terminal">
      {/* Kept opacity-20 so it looks like a nice watermark in both themes */}
      <div className="absolute inset-0 z-0 flex flex-col justify-center opacity-20 pointer-events-none select-none">
        <div className="marquee-container -rotate-12 scale-150">
          {/* CHANGED: Added text-black and dark:text-white */}
          <div className="marquee-content font-headline text-black dark:text-white text-9xl uppercase tracking-tighter">
            REACT NODE.JS JAVA KUBERNETES WEBRTC DOCKER REDIS NEXT.JS TYPESCRIPT AWS CI/CD MONGO DB SCALE REACT NODE.JS JAVA KUBERNETES WEBRTC DOCKER REDIS NEXT.JS TYPESCRIPT AWS CI/CD MONGO DB SCALE
          </div>
        </div>
        <div className="marquee-container -rotate-12 scale-150 mt-12">
          {/* CHANGED: Added text-black and dark:text-white */}
          <div className="marquee-content font-headline text-black dark:text-white text-9xl uppercase tracking-tighter" style={{ animationDirection: 'reverse' }}>
            FULL-STACK DISTRIBUTED REAL-TIME ARCHITECTURE MICROSERVICES BACKEND UI ENGINEER FULL-STACK DISTRIBUTED REAL-TIME ARCHITECTURE MICROSERVICES BACKEND UI ENGINEER
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col md:flex-row md:items-end justify-between">
        <div className="flex-1">
          {/* You might also want to ensure this main heading adapts to dark mode if it doesn't already! */}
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

        <div className="relative w-full md:w-[450px] lg:w-[600px] aspect-[4/5] mt-12 md:mt-0 flex items-end justify-center">
          <div className="absolute inset-0 portrait-mask bg-gradient-to-t from-background to-transparent z-10"></div>
          <div className="relative w-full h-full flex items-end justify-center overflow-hidden">
            <svg className="absolute bottom-0 w-[90%] h-auto fill-slate-800/40" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 20C80 20 65 35 65 55C65 75 80 90 100 90C120 90 135 75 135 55C135 35 120 20 100 20ZM40 180C40 140 70 110 100 110C130 110 160 140 160 180H40Z"></path>
            </svg>
            <div className="absolute inset-0 z-20 mix-blend-overlay opacity-30 pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-full h-px bg-primary/40 animate-pulse"></div>
              <div className="absolute top-1/2 left-0 w-full h-px bg-secondary/40 animate-pulse delay-500"></div>
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 font-mono text-[8px] text-blue-500/40 whitespace-pre">
              {`01011001 01000001 01000100 01000001 01010110
01010110 01001001 01010110 01000101 01001011`}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
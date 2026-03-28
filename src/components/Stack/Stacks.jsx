export default function Stack() {
  return (
    <section className="py-24 bg-surface-container-low px-8 md:px-24 relative overflow-hidden" id="stack">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 flex flex-col md:flex-row md:items-end gap-6">
          <h2 className="font-headline font-black text-6xl tracking-tighter uppercase text-on-surface">SYSTEM<br />TOPOLOGY</h2>
          <div className="h-px flex-grow bg-outline-variant/30 mb-4 hidden md:block"></div>
          <div className="font-label text-xs tracking-[0.2em] text-outline uppercase mb-4">[ TECHNICAL_INFRASTRUCTURE_GRAPH ]</div>
        </div>
        
        <div className="relative min-h-[600px] flex items-center justify-center">
          {/* Animated SVG Background Lines */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none opacity-60 dark:opacity-20" 
            preserveAspectRatio="xMidYMid slice" 
            viewBox="0 0 1000 600"
          >
            <path className="topology-line stroke-secondary stroke-2 fill-none" d="M200 300 L500 300"></path>
            <path className="topology-line stroke-primary stroke-2 fill-none" d="M500 300 L800 300"></path>
            <path className="topology-line stroke-tertiary stroke-2 fill-none" d="M500 150 L500 300"></path>
            <path className="topology-line stroke-on-surface stroke-2 fill-none" d="M500 300 L500 450"></path>
            <path className="topology-line stroke-secondary stroke-1 fill-none" d="M200 300 L500 150"></path>
            <path className="topology-line stroke-primary stroke-1 fill-none" d="M800 300 L500 450"></path>
            
            {/* NEW: DevOps to Center Hub Connection */}
            <path className="topology-line stroke-tertiary stroke-2 fill-none dark:stroke-tertiary/80" d="M200 450 L500 300"></path>
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10 w-full max-w-5xl">
            {/* Center Hub */}
            <div className="md:col-start-2 md:row-start-2 flex justify-center items-center">
              <div className="w-40 h-40 rounded-full border-4 border-dashed border-outline-variant/50 flex items-center justify-center bg-surface/50 backdrop-blur-md hover:scale-110 transition-transform duration-500 group">
                <span className="material-symbols-outlined text-4xl text-outline-variant group-hover:text-primary transition-colors">settings_input_component</span>
              </div>
            </div>

            {/* Node 1: Frontend/UI */}
            <div className="md:col-start-1 md:row-start-2 flex justify-center items-center">
              <div className="p-6 bg-surface-container border border-secondary/20 rounded-xl shadow-[0_0_20px_rgba(76,215,246,0.1)] hover:shadow-[0_0_30px_rgba(76,215,246,0.2)] hover:scale-105 transition-all duration-300 w-full max-w-[240px]">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-secondary">web</span>
                  <h3 className="font-headline font-bold tracking-tight">FRONTEND/UI</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['REACT', 'NEXT.JS', 'TYPESCRIPT', 'TAILWIND', 'VITE'].map(tech => (
                    <span key={tech} className="px-2 py-1 bg-secondary/5 text-secondary text-[10px] font-bold border border-secondary/10 rounded">{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Node 2: Backend/DSA */}
            <div className="md:col-start-2 md:row-start-1 flex justify-center items-center">
              <div className="p-6 bg-surface-container border border-primary/20 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.1)] hover:shadow-[0_0_30px_rgba(37,99,235,0.2)] hover:scale-105 transition-all duration-300 w-full max-w-[240px]">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-primary">data_object</span>
                  <h3 className="font-headline font-bold tracking-tight">BACKEND/DSA</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['NODE.JS', 'EXPRESS', 'FASTIFY', 'JAVA', 'PYTHON', 'C'].map(tech => (
                    <span key={tech} className="px-2 py-1 bg-primary/5 text-primary text-[10px] font-bold border border-primary/10 rounded">{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Node 3: Data Store */}
            <div className="md:col-start-3 md:row-start-2 flex justify-center items-center">
              <div className="p-6 bg-surface-container border border-tertiary-fixed/20 rounded-xl shadow-[0_0_20px_rgba(255,181,150,0.1)] hover:shadow-[0_0_30px_rgba(255,181,150,0.2)] hover:scale-105 transition-all duration-300 w-full max-w-[240px]">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined bg-pink-600/5 text-pink-600">database</span>
                  <h3 className="font-headline font-bold tracking-tight">DATA STORE</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['MONGODB', 'POSTGRES', 'MYSQL', 'REDIS'].map(tech => (
                    <span key={tech} className="px-2 py-1 bg-pink-600/5 text-pink-600 text-[10px] font-bold border border-tertiary-fixed/10 rounded">{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Node 4: Real-Time */}
            <div className="md:col-start-2 md:row-start-3 flex justify-center items-center">
              <div className="p-6 bg-surface-container border border-on-surface/20 rounded-xl shadow-[0_0_20px_rgba(229,226,225,0.05)] hover:shadow-[0_0_30px_rgba(229,226,225,0.1)] hover:scale-105 transition-all duration-300 w-full max-w-[240px]">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-on-surface">hub</span>
                  <h3 className="font-headline font-bold tracking-tight">REAL-TIME</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['WEBRTC', 'SOCKET.IO'].map(tech => (
                    <span key={tech} className="px-2 py-1 bg-on-surface/5 text-on-surface text-[10px] font-bold border border-on-surface/10 rounded">{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Node 5: DevOps */}
            <div className="md:col-start-1 md:row-start-3 flex justify-center items-center">
              <div className="p-6 bg-surface-container border border-tertiary/20 rounded-xl shadow-[0_0_20px_rgba(255,181,150,0.1)] hover:shadow-[0_0_30px_rgba(255,181,150,0.2)] hover:scale-105 transition-all duration-300 w-full max-w-[240px]">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-tertiary">cloud</span>
                  <h3 className="font-headline font-bold tracking-tight">DEVOPS/INFRA</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['DOCKER', 'GIT', 'GITHUB'].map(tech => (
                    <span key={tech} className="px-2 py-1 bg-tertiary/5 text-tertiary text-[10px] font-bold border border-tertiary/10 rounded">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DevPipeline() {
  return (
    <section className="py-24 bg-surface px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 flex items-center justify-between">
          <div>
            <h2 className="font-headline font-black text-4xl tracking-tighter uppercase text-on-surface">DEV_PIPELINE</h2>
            <div className="w-12 h-1 bg-secondary mt-2"></div>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] text-green-500 bg-green-500/5 px-3 py-1 border border-green-500/20 rounded-full">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> SYSTEM: ONLINE
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Project 1: KINETIC_CORE */}
          <div className="bg-surface-container-high p-8 border border-white/5 rounded-xl group hover:border-secondary/30 transition-colors">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary/10 flex items-center justify-center rounded-lg">
                  <span className="material-symbols-outlined text-secondary">rocket_launch</span>
                </div>
                <div>
                  <h3 className="font-headline font-bold text-xl uppercase tracking-tight">KINETIC_CORE</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-[10px] font-bold text-green-500 uppercase">IN PROGRESS</span>
                  </div>
                </div>
              </div>
              <span className="font-mono text-xs text-outline">v0.7.2-alpha</span>
            </div>
            <p className="text-sm text-outline font-body leading-relaxed mb-8">
              Developing a next-generation distributed state management library for low-latency reactive applications.
            </p>
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold uppercase text-outline tracking-widest">DEPLOYMENT_PROGRESS</span>
                <span className="text-xs font-black text-secondary">70%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-[70%] shadow-[0_0_10px_rgba(76,215,246,0.5)]"></div>
              </div>
            </div>
            <div className="flex justify-between items-end">
              <div className="flex flex-wrap gap-2">
                {['Node.js', 'Redis', 'TypeScript'].map(tech => (
                  <span key={tech} className="px-2 py-0.5 bg-surface/50 border border-white/5 text-[9px] font-bold text-outline uppercase rounded">{tech}</span>
                ))}
              </div>
              <span className="text-[9px] font-mono text-outline/50 uppercase">UPDATED: 2H AGO</span>
            </div>
          </div>
          {/* Project 2: VOID_NETWORK */}
          <div className="bg-surface-container-high p-8 border border-white/5 rounded-xl group hover:border-primary/30 transition-colors">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-lg">
                  <span className="material-symbols-outlined text-primary">cloud_sync</span>
                </div>
                <div>
                  <h3 className="font-headline font-bold text-xl uppercase tracking-tight">VOID_NETWORK</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-[10px] font-bold text-green-500 uppercase">IN PROGRESS</span>
                  </div>
                </div>
              </div>
              <span className="font-mono text-xs text-outline">v0.4.5-beta</span>
            </div>
            <p className="text-sm text-outline font-body leading-relaxed mb-8">
              Architecting a zero-trust peer-to-peer data synchronization engine with end-to-end encryption.
            </p>
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold uppercase text-outline tracking-widest">DEPLOYMENT_PROGRESS</span>
                <span className="text-xs font-black text-primary">45%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[45%] shadow-[0_0_10px_rgba(37,99,235,0.5)]"></div>
              </div>
            </div>
            <div className="flex justify-between items-end">
              <div className="flex flex-wrap gap-2">
                {['Java', 'WebRTC', 'Docker'].map(tech => (
                  <span key={tech} className="px-2 py-0.5 bg-surface/50 border border-white/5 text-[9px] font-bold text-outline uppercase rounded">{tech}</span>
                ))}
              </div>
              <span className="text-[9px] font-mono text-outline/50 uppercase">UPDATED: 1D AGO</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

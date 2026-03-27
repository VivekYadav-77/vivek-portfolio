export default function Sidebar() {
  return (
    <aside className="fixed left-6 top-1/2 -translate-y-1/2 h-[614px] w-20 rounded-full border border-white/10 bg-slate-900/40 dark:bg-zinc-900/40 backdrop-blur-xl flex flex-col items-center justify-center gap-8 py-10 shadow-[0_0_40px_rgba(37,99,235,0.1)] z-40 hidden lg:flex">
      <div className="flex flex-col items-center gap-1 mb-4">
        <span className="text-on-surface font-headline font-bold text-[10px] uppercase">SYSTEM</span>
        <span className="text-blue-500 font-headline text-[8px] animate-pulse">ACTIVE</span>
      </div>
      <a className="group flex flex-col items-center gap-2 text-blue-400 border-r-2 border-blue-500 pr-2" href="#terminal">
        <span className="material-symbols-outlined text-xl" data-icon="terminal">terminal</span>
        <span className="font-headline text-[8px] tracking-[0.2em] uppercase">TERMINAL</span>
      </a>
      <a className="group flex flex-col items-center gap-2 text-slate-500 hover:bg-white/5 p-2 rounded-lg transition-transform hover:scale-110" href="#projects">
        <span className="material-symbols-outlined text-xl" data-icon="layers">layers</span>
        <span className="font-headline text-[8px] tracking-[0.2em] uppercase">PROJECTS</span>
      </a>
      <a className="group flex flex-col items-center gap-2 text-slate-500 hover:bg-white/5 p-2 rounded-lg transition-transform hover:scale-110" href="#stack">
        <span className="material-symbols-outlined text-xl" data-icon="memory">memory</span>
        <span className="font-headline text-[8px] tracking-[0.2em] uppercase">STACK</span>
      </a>
      <a className="group flex flex-col items-center gap-2 text-slate-500 hover:bg-white/5 p-2 rounded-lg transition-transform hover:scale-110" href="#contact">
        <span className="material-symbols-outlined text-xl" data-icon="alternate_email">alternate_email</span>
        <span className="font-headline text-[8px] tracking-[0.2em] uppercase">CONTACT</span>
      </a>
    </aside>
  );
}

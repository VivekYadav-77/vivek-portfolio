import { ITechStackDoc } from "@/types";

interface StackProps {
  techStacks: ITechStackDoc[];
}

export default function Stack({ techStacks }: StackProps) {
  // Define fixed positions for the first 5 categories to match the topology design
  const nodeClasses = [
    "md:col-start-1 md:row-start-2", // Node 1: Left
    "md:col-start-2 md:row-start-1", // Node 2: Top
    "md:col-start-3 md:row-start-2", // Node 3: Right
    "md:col-start-2 md:row-start-3", // Node 4: Bottom
    "md:col-start-1 md:row-start-3", // Node 5: Bottom-Left
  ];

  const colors = [
    { text: "text-secondary", border: "border-secondary/20", shadow: "shadow-[0_0_20px_rgba(76,215,246,0.1)]", hoverShadow: "hover:shadow-[0_0_30px_rgba(76,215,246,0.2)]", badge: "bg-secondary/5 text-secondary border-secondary/10", icon: "web" },
    { text: "text-primary", border: "border-primary/20", shadow: "shadow-[0_0_20px_rgba(37,99,235,0.1)]", hoverShadow: "hover:shadow-[0_0_30px_rgba(37,99,235,0.2)]", badge: "bg-primary/5 text-primary border-primary/10", icon: "data_object" },
    { text: "text-pink-600", border: "border-pink-600/20", shadow: "shadow-[0_0_20px_rgba(255,181,150,0.1)]", hoverShadow: "hover:shadow-[0_0_30px_rgba(255,181,150,0.2)]", badge: "bg-pink-600/5 text-pink-600 border-pink-600/10", icon: "database" },
    { text: "text-on-surface", border: "border-on-surface/20", shadow: "shadow-[0_0_20px_rgba(229,226,225,0.05)]", hoverShadow: "hover:shadow-[0_0_30px_rgba(229,226,225,0.1)]", badge: "bg-on-surface/5 text-on-surface border-on-surface/10", icon: "hub" },
    { text: "text-tertiary", border: "border-tertiary/20", shadow: "shadow-[0_0_20px_rgba(255,181,150,0.1)]", hoverShadow: "hover:shadow-[0_0_30px_rgba(255,181,150,0.2)]", badge: "bg-tertiary/5 text-tertiary border-tertiary/10", icon: "cloud" },
  ];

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
            className="absolute inset-0 w-full h-full pointer-events-none opacity-60 dark:opacity-20 hidden md:block" 
            preserveAspectRatio="xMidYMid slice" 
            viewBox="0 0 1000 600"
          >
            <path className="topology-line stroke-secondary stroke-2 fill-none" d="M200 300 L500 300"></path>
            <path className="topology-line stroke-primary stroke-2 fill-none" d="M500 300 L800 300"></path>
            <path className="topology-line stroke-tertiary stroke-2 fill-none" d="M500 150 L500 300"></path>
            <path className="topology-line stroke-on-surface stroke-2 fill-none" d="M500 300 L500 450"></path>
            <path className="topology-line stroke-secondary stroke-1 fill-none" d="M200 300 L500 150"></path>
            <path className="topology-line stroke-primary stroke-1 fill-none" d="M800 300 L500 450"></path>
            <path className="topology-line stroke-tertiary stroke-2 fill-none dark:stroke-tertiary/80" d="M200 450 L500 300"></path>
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10 w-full max-w-5xl">
            {/* Center Hub */}
            <div className="md:col-start-2 md:row-start-2 flex justify-center items-center">
              <div className="w-40 h-40 rounded-full border-4 border-dashed border-outline-variant/50 flex items-center justify-center bg-surface/50 backdrop-blur-md hover:scale-110 transition-transform duration-500 group">
                <span className="material-symbols-outlined text-4xl text-outline-variant group-hover:text-primary transition-colors">settings_input_component</span>
              </div>
            </div>

            {/* Dynamic Nodes from Database */}
            {techStacks.map((stack, index) => {
              const posClass = nodeClasses[index % nodeClasses.length];
              const color = colors[index % colors.length];

              return (
                <div key={stack.category} className={`${posClass} flex justify-center items-center`}>
                  <div className={`p-6 bg-surface-container border ${color.border} rounded-xl ${color.shadow} ${color.hoverShadow} hover:scale-105 transition-all duration-300 w-full max-w-[240px]`}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`material-symbols-outlined ${color.text}`}>{color.icon}</span>
                      <h3 className="font-headline font-bold tracking-tight uppercase">{stack.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {stack.items.map(item => (
                        <span key={item.name} className={`px-2 py-1 text-[10px] font-bold border rounded ${color.badge}`}>
                          {item.name.toUpperCase()}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
            
          </div>
        </div>
      </div>
    </section>
  );
}

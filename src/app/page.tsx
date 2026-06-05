export default function Home() {
  return (
    <main className="min-h-screen bg-background text-on-surface flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-heading font-bold text-primary">
          Vivek Yadav Portfolio
        </h1>
        <p className="text-on-surface-variant text-lg">
          🚧 Migration in progress — Phase 1: Foundation &amp; Setup
        </p>
        <div className="flex gap-4 justify-center">
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-chip text-sm font-mono">
            Next.js 16
          </span>
          <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-chip text-sm font-mono">
            TypeScript
          </span>
          <span className="px-3 py-1 bg-tertiary/10 text-tertiary rounded-chip text-sm font-mono">
            MongoDB
          </span>
        </div>
      </div>
    </main>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-black text-green-500 font-retro selection:bg-green-500 selection:text-black">
      <div className="crt-overlay pointer-events-none"></div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

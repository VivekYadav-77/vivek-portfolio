import "./admin.css";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen admin-bg" style={{ cursor: "crosshair" }}>
      <div className="scanlines"></div>
      <div className="cyber-grid"></div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

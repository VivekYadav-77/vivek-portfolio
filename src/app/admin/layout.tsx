import "./admin.css";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen admin-bg admin-text font-body">
      <div className="relative z-10">{children}</div>
    </div>
  );
}

"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "./LogoutButton";
import ThemeToggle from "@/components/ThemeToggle/ThemeToggle";
import ColorThemeToggle from "@/components/ThemeToggle/ColorThemeToggle";
import { AdminNotificationProvider } from "@/components/Admin/AdminNotificationContext";

interface NavLink {
  name: string;
  href: string;
  icon: string;
}

export default function AdminClientShell({ 
  children, 
  navLinks 
}: { 
  children: React.ReactNode; 
  navLinks: NavLink[]; 
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  // Drag-to-scroll state for desktop mouse users
  const scrollRef = useRef<HTMLElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragged, setDragged] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setDragged(false);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; // scroll-fast
    scrollRef.current.scrollLeft = scrollLeft - walk;
    if (Math.abs(x - startX) > 5) setDragged(true);
  };

  return (
    <AdminNotificationProvider>
      <div className="flex min-h-screen relative">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ───────────────────────────────────────── */}
      <aside 
        className={`
          admin-sidebar w-64 flex flex-col p-4 md:p-[var(--spacing-admin-gutter)] gap-4 shrink-0 z-50 fixed top-0 h-full overflow-y-auto
          transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:hidden
        `}
      >
        {/* Header */}
        <div className="mb-4 flex justify-between items-start">
          <div>
            <h1 className="admin-heading-lg">CYBER-NATURE</h1>
            <p className="admin-body-md opacity-70 text-sm">Portfolio Admin v1.0</p>
          </div>
          {/* Close button for mobile inside sidebar */}
          <button 
            className="md:hidden admin-btn admin-btn-pink !p-1 !min-w-[32px] h-8 flex items-center justify-center shrink-0 ml-2"
            onClick={() => setIsSidebarOpen(false)}
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-grow space-y-3">
          {navLinks.map((link, i) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`admin-nav-link animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards] btn-hard-push ${isActive ? "admin-nav-link-active" : ""}`}
                style={{ animationDelay: `${i * 0.06}s`, opacity: 0 }}
                onClick={() => setIsSidebarOpen(false)}
              >
                <span className="material-symbols-outlined text-[20px]">{link.icon}</span>
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Decorative Hanging Frames */}
        <div className="flex gap-4 pointer-events-none mt-2 mb-2 justify-center">
          <div className="w-8 h-10 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] sway-animation" style={{ animationDelay: "-0.7s", animationDuration: "3s" }}></div>
          <div className="w-10 h-8 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-pink)] sway-animation" style={{ animationDelay: "-1.5s", animationDuration: "3.5s" }}></div>
          <div className="w-6 h-6 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-yellow)] sway-animation" style={{ animationDelay: "-2.2s", animationDuration: "2.8s" }}></div>
        </div>

        {/* Bottom Section */}
        <div className="mt-auto border-t-2 border-[var(--color-admin-border)] pt-4 space-y-3 animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]" style={{ animationDelay: "0.5s", opacity: 0 }}>
          <div className="flex items-center justify-between">
            <a href="https://github.com/VivekYadav-77" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 admin-body-md text-xs hover:underline">
              <span className="material-symbols-outlined text-[18px]">menu_book</span>
              Docs
            </a>
            <div className="flex gap-2">
              <ColorThemeToggle direction="up" />
              <ThemeToggle />
            </div>
          </div>
          <LogoutButton />
        </div>
      </aside>

      {/* ── Main Content Area ────────────────────────────────── */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        <header className="admin-topbar sticky top-0 z-30 flex justify-between items-center px-4 md:px-[var(--spacing-admin-margin-desktop)] w-full min-w-0 h-auto min-h-16 py-3 gap-4">
          <div className="flex items-center gap-4 shrink-0">
            {/* Hamburger Menu Button */}
            <button 
              className="md:hidden admin-btn admin-btn-mint !p-1 !min-w-[40px] h-10 flex items-center justify-center"
              onClick={() => setIsSidebarOpen(true)}
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <span className="admin-heading-md">BIO-ADMIN</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex flex-1 min-w-0 overflow-hidden px-2">
            <nav 
              ref={scrollRef}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
              className="flex items-center gap-3 overflow-x-auto w-full px-2 py-2 scrollbar-hide touch-pan-x cursor-grab active:cursor-grabbing admin-body-md text-sm select-none"
            >
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      if (dragged) e.preventDefault();
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 border-2 transition-all whitespace-nowrap text-sm font-bold tracking-tight uppercase shrink-0 ${
                      isActive 
                        ? "bg-[var(--color-admin-text)] text-[var(--color-admin-surface)] border-[var(--color-admin-text)] translate-y-[2px] translate-x-[2px]" 
                        : "bg-[var(--color-admin-surface)] text-[var(--color-admin-text)] border-[var(--color-admin-border)] neo-shadow-xs hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none hover:bg-[var(--color-admin-surface-container)]"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px] pointer-events-none">{link.icon}</span>
                    <span className="pointer-events-none">{link.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {/* Desktop utilities */}
            <div className="hidden md:flex items-center gap-3">
              <ColorThemeToggle direction="down" />
              <ThemeToggle />
              <LogoutButton className="!w-auto px-4 !py-1.5 !text-xs !h-9" />
            </div>

            {/* Cyborg Bird Avatar */}
            <div className="w-10 h-10 border-2 border-black neo-shadow-xs overflow-hidden bg-white shrink-0">
              <img
                src="/images/admin/cyborg-bird.png"
                alt="Cyber-Bird"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* ── Main Content Canvas ─────────────────────────── */}
        <main className="flex-1 px-4 py-6 md:p-[var(--spacing-admin-margin-desktop)] overflow-y-auto relative w-full overflow-x-hidden">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  </AdminNotificationProvider>
);
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ThemeToggle from "@/components/portfolio/ThemeToggle/ThemeToggle";
import ColorThemeToggle from "@/components/portfolio/ThemeToggle/ColorThemeToggle";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push("/admin");
        router.refresh();
      } else {
        setError(data.error || "Access Denied");
      }
    } catch (err) {
      setError("Connection Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Digital Tree — bottom-right decoration */}
      <img
        src="/images/admin/digital-tree.png"
        alt=""
        className="absolute bottom-0 right-0 w-[60%] max-w-[700px] object-contain translate-y-12 translate-x-12 opacity-80 z-0 tree-draw-effect pointer-events-none hidden sm:block"
      />

      {/* Floating sticker label */}
      <div className="fixed bottom-8 left-8 sticker-rotate-right z-10 pointer-events-none hidden sm:block">
        <div className="bg-[var(--color-admin-yellow)] border-2 border-black p-2 admin-label-bold neo-shadow-xs">
          SYSTEM STATUS: SECURE
        </div>
      </div>

      {/* Theme and Color Palette Toggles */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        <ColorThemeToggle direction="down" />
        <ThemeToggle />
      </div>

      {/* Login Card */}
      <div className="admin-card max-w-lg w-full animate-[pop-in_0.4s_ease-out_forwards] relative z-10 overflow-hidden">
        {/* Cyborg Bird — floating in top-right */}
        <img
          src="/images/admin/cyborg-bird.png"
          alt="Cyber Bird"
          className="absolute -top-8 -right-6 w-24 h-24 sm:w-36 sm:h-36 rotate-12 drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:scale-110 transition-transform cursor-pointer float-animation z-20 pointer-events-auto hidden sm:block"
        />

        {/* Sticker label — rotated */}
        <div className="absolute top-4 left-4 z-20 sticker-rotate-left">
          <span className="bg-[var(--color-admin-pink)] text-white px-3 py-1 border-2 border-black admin-label-bold text-xs">
            AUTHENTICATION REQUIRED
          </span>
        </div>

        {/* Yellow accent header bar */}
        <div className="admin-topbar px-6 sm:px-8 py-6 pt-14">
          <h1 className="admin-heading-lg text-black">CYBER-NATURE</h1>
          <p className="admin-body-md opacity-70 text-black">BIO-ADMIN // Portal v1.0</p>
        </div>

        <div className="p-6 sm:p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block admin-label-bold mb-2">PASSWORD</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="admin-input w-full pr-12"
                  placeholder="Enter access key..."
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-admin-muted)] hover:text-black transition-colors flex items-center justify-center"
                  tabIndex={-1}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-[var(--color-admin-pink)] text-black admin-label-bold px-4 py-3 border-4 border-black flex items-center gap-2 neo-shadow-xs text-sm">
                <span className="material-symbols-outlined text-[20px]">error</span>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="admin-btn admin-btn-mint w-full text-lg py-4 flex items-center justify-center gap-2 btn-hard-push"
            >
              {loading ? "AUTHENTICATING..." : "AUTHENTICATE"}
              <span className="material-symbols-outlined text-[22px]">
                {loading ? "hourglass_empty" : "login"}
              </span>
            </button>
          </form>

          <div className="mt-8 pt-4 border-t-2 border-[var(--color-admin-border)] text-center admin-label-bold text-[var(--color-admin-muted)] text-xs">
            <p>© 2026 Vivek Yadav // All Systems Reserved</p>
          </div>
        </div>
      </div>
    </div>
  );
}

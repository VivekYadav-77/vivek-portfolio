"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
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
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="admin-card max-w-md w-full animate-[pop-in_0.4s_ease-out_forwards]">
        {/* Yellow accent header bar */}
        <div className="bg-[var(--color-admin-yellow)] border-b-2 border-[var(--color-admin-border)] px-8 py-5">
          <h1 className="text-2xl font-heading font-black text-black">Admin Login</h1>
        </div>

        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-mono font-bold mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="admin-input"
                placeholder="Enter password"
                autoFocus
              />
            </div>

            {error && (
              <div className="bg-[var(--color-admin-pink)] text-black text-sm font-mono font-bold px-4 py-3 border-2 border-black flex items-center gap-2">
                <span className="material-symbols-outlined">error</span>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="admin-btn admin-btn-primary w-full text-base py-3"
            >
              {loading ? "Authenticating..." : "Login"}
              <span className="material-symbols-outlined text-[18px]">
                {loading ? "hourglass_empty" : "login"}
              </span>
            </button>
          </form>

          <div className="mt-8 text-center text-xs text-[var(--color-admin-muted)] font-mono">
            <p>© 2026 Vivek Yadav</p>
          </div>
        </div>
      </div>
    </div>
  );
}

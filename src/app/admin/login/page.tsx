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
      <div className="pixel-borders border-4 border-green-500 bg-black p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-2xl mb-2 text-green-500 drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]">SYSTEM LOGIN</h1>
          <p className="text-xs text-green-700">UNAUTHORIZED ACCESS PROHIBITED</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs mb-2">PASSWORD_</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border-2 border-green-500 text-green-500 p-3 focus:outline-none focus:border-green-400 font-retro text-sm"
              placeholder="ENTER PASSKEY"
              autoFocus
            />
          </div>

          {error && (
            <div className="text-red-500 text-xs animate-pulse">
              [ERROR] {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 text-black py-3 px-4 font-bold hover:bg-green-400 active:bg-green-600 transition-colors disabled:opacity-50 text-sm"
          >
            {loading ? "AUTHENTICATING..." : "ENTER"}
          </button>
        </form>

        <div className="mt-8 text-center text-[10px] text-green-800">
          <p>SECURE TERMINAL V1.0</p>
          <p>© 2026 VIVEK YADAV</p>
        </div>
      </div>
    </div>
  );
}

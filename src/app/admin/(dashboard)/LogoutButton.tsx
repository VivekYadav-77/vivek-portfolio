"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton({ className = "w-full" }: { className?: string }) {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      className={`admin-btn admin-btn-pink justify-center btn-hard-push ${className}`}
    >
      <span className="material-symbols-outlined text-[18px]">logout</span>
      DISCONNECT
    </button>
  );
}

"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      className="admin-btn admin-btn-danger w-full justify-center"
    >
      <span className="material-symbols-outlined text-[18px]">logout</span>
      Logout
    </button>
  );
}

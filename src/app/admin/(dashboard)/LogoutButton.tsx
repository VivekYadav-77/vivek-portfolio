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
      className="w-full text-left py-2 px-4 hover:bg-green-500 hover:text-black text-red-500 transition-colors"
    >
      [LOGOUT]
    </button>
  );
}

"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="flex w-full items-center gap-3 rounded-xl bg-red-500/10 px-4 py-3 text-sm font-bold text-red-600 transition-all hover:bg-red-500/20 hover:text-red-700"
    >
      <LogOut className="h-5 w-5" />
      Cerrar sesión
    </button>
  );
}

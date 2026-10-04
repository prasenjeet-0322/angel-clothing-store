"use client";

import React from "react";
import { Menu, Sparkles } from "lucide-react";

interface AdminHeaderProps {
  onOpenMobileMenu: () => void;
  title: string;
}

export function AdminHeader({ onOpenMobileMenu, title }: AdminHeaderProps) {
  return (
    <header className="h-16 bg-[#FAF9F6] border-b border-stone-200 px-6 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-4">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl text-stone-600 hover:bg-stone-100 transition"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-medium font-serif text-stone-900">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Firestore Connected</span>
        </div>
        <div className="flex items-center gap-2 pl-2 border-l border-stone-200">
          <div className="w-8 h-8 rounded-full bg-stone-900 text-white flex items-center justify-center font-serif text-sm font-semibold">
            S
          </div>
          <span className="text-xs font-medium text-stone-700 hidden md:inline">Admin</span>
        </div>
      </div>
    </header>
  );
}

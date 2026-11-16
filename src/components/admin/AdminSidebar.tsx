"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Package,
  PlusCircle,
  Settings,
  ExternalLink,
  LogOut,
  Sparkles,
  ShoppingBag,
} from "lucide-react";

interface AdminSidebarProps {
  onCloseMobile?: () => void;
}

export function AdminSidebar({ onCloseMobile }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const navItems = [
    {
      name: "Orders & Payments",
      href: "/admin/orders",
      icon: ShoppingBag,
      exact: false,
    },
    {
      name: "Products",
      href: "/admin",
      icon: Package,
      exact: true,
    },
    {
      name: "Add Product",
      href: "/admin/products/new",
      icon: PlusCircle,
      exact: false,
    },
    {
      name: "Site Settings",
      href: "/admin/settings",
      icon: Settings,
      exact: false,
    },
  ];

  const isActive = (item: (typeof navItems)[0]) => {
    if (item.exact) {
      return pathname === item.href;
    }
    return pathname.startsWith(item.href);
  };

  return (
    <aside className="w-64 bg-[#1C1917] text-stone-200 flex flex-col h-full border-r border-stone-800 shrink-0">
      {/* Brand Header */}
      <div className="p-6 border-b border-stone-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#8B5A2B] to-[#5C3B1A] flex items-center justify-center text-white shadow-sm shrink-0 border border-amber-600/30">
            <Sparkles className="w-4 h-4 text-amber-200" />
          </div>
          <span className="font-serif text-lg tracking-wider font-semibold text-white">Angel Clothing</span>
          <span className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded bg-stone-800 text-stone-400 ml-auto border border-stone-700">
            Admin
          </span>
        </div>
        <p className="text-xs text-stone-400 mt-1">Catalog Management</p>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = isActive(item);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMobile}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? "bg-[#8B5A2B] text-white shadow-sm font-semibold"
                  : "text-stone-400 hover:text-white hover:bg-stone-800/60"
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? "text-white" : "text-stone-400"}`} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Footer Actions */}
      <div className="p-4 border-t border-stone-800 space-y-1">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-stone-400 hover:text-white hover:bg-stone-800/60 transition"
        >
          <ExternalLink className="w-4 h-4 text-stone-400" />
          <span>View Live Store</span>
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-rose-400 hover:text-rose-300 hover:bg-rose-950/30 transition text-left"
        >
          <LogOut className="w-4 h-4 text-rose-400" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

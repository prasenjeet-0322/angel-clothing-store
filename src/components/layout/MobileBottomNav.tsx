"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { InstagramIcon } from "@/components/common/InstagramIcon";

interface MobileBottomNavProps {
  whatsappNumber?: string;
  storeName?: string;
  instagramUrl?: string;
}

const DEFAULT_INSTAGRAM =
  "https://www.instagram.com/sanvi_cllothing_store?stkn=M2xrMWE3bXVvMWZm";

export function MobileBottomNav({
  whatsappNumber = "917240302469",
  storeName = "Sanvi Clothing Store",
  instagramUrl = DEFAULT_INSTAGRAM,
}: MobileBottomNavProps) {
  const pathname = usePathname();

  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    `Hi ${storeName}, I would like to place an order.`
  )}`;

  const isHome = pathname === "/";
  const isCollections = pathname.startsWith("/shop") || pathname.startsWith("/product");

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-lg border-t border-stone-200/80 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] md:hidden safe-area-bottom"
    >
      <div className="grid grid-cols-4 h-16 max-w-md mx-auto px-2">
        {/* 1. Home */}
        <Link
          href="/"
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            isHome
              ? "text-[#8B5A2B] font-semibold"
              : "text-stone-500 hover:text-stone-900"
          }`}
        >
          <Home className={`w-5 h-5 transition-transform ${isHome ? "scale-110" : ""}`} />
          <span className="text-[10px] tracking-wider uppercase leading-none">
            Home
          </span>
        </Link>

        {/* 2. Collections */}
        <Link
          href="/shop"
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            isCollections
              ? "text-[#8B5A2B] font-semibold"
              : "text-stone-500 hover:text-stone-900"
          }`}
        >
          <LayoutGrid
            className={`w-5 h-5 transition-transform ${isCollections ? "scale-110" : ""}`}
          />
          <span className="text-[10px] tracking-wider uppercase leading-none">
            Collections
          </span>
        </Link>

        {/* 3. WhatsApp Order */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 text-[#25D366] hover:text-[#128C7E] transition-colors"
        >
          <div className="w-7 h-7 rounded-full bg-[#25D366]/10 flex items-center justify-center">
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
          </div>
          <span className="text-[10px] tracking-wider uppercase font-semibold leading-none text-stone-700">
            WhatsApp
          </span>
        </a>

        {/* 4. Instagram */}
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 text-stone-500 hover:text-[#E1306C] transition-colors"
        >
          <InstagramIcon className="w-5 h-5" />
          <span className="text-[10px] tracking-wider uppercase leading-none">
            Instagram
          </span>
        </a>
      </div>
    </nav>
  );
}

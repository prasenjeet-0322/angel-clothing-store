"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";

interface NavbarProps {
  whatsappNumber?: string;
  storeName?: string;
}

export function Navbar({
  whatsappNumber = "917240302469",
  storeName = "Sanvi Clothing Store",
}: NavbarProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Collection", href: "/shop" },
  ];

  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, "");
  const generalWhatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    `Hi ${storeName}, I would like to inquire about your collection.`
  )}`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#FAF9F6]/95 backdrop-blur-md shadow-xs border-b border-stone-200/80 py-2.5 sm:py-3"
            : "bg-[#FAF9F6] border-b border-stone-200/50 py-3 sm:py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo Image + Typography */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-stone-200 shadow-sm shrink-0 group-hover:scale-105 transition-transform duration-300">
                <Image
                  src="/logo.png"
                  alt="Saanvi Voguery Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-2xl tracking-[0.18em] font-medium text-stone-900 leading-none">
                  SANVI
                </span>
                <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.25em] text-stone-400 font-medium mt-1">
                  Voguery • Clothing
                </span>
              </div>
            </Link>

            {/* Desktop Center Links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-xs uppercase tracking-widest transition-colors font-medium ${
                      isActive
                        ? "text-[#8B5A2B] font-semibold"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Side: Desktop Quick Action (Burger removed on mobile in favor of bottom nav) */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366]/10 text-emerald-800 hover:bg-[#25D366]/20 transition text-xs font-semibold border border-[#25D366]/20"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Dock */}
      <MobileBottomNav
        whatsappNumber={whatsappNumber}
        storeName={storeName}
      />
    </>
  );
}

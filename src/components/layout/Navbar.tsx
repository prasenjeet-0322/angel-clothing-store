"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { InstagramIcon } from "@/components/common/InstagramIcon";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";

interface NavbarProps {
  whatsappNumber?: string;
  storeName?: string;
  instagramUrl?: string;
}

export function Navbar({
  whatsappNumber = "+91 80055 69950",
  storeName = "Angel clothing store",
  instagramUrl = "https://www.instagram.com/angel_woman_kids_store?vrfl=M2k0eGMwMjdjdjY2",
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
  const generalWhatsappUrl = `https://wa.me/918005569950?text=${encodeURIComponent("hey what's the pric eof this webiste ?")}`;

  return (
    <>
      {/* Top Promotional Announcement Banner */}
      <div className="bg-[#8B5A2B] text-white py-2 px-3 text-center text-xs font-medium tracking-wide flex items-center justify-center gap-2 shadow-xs">
        <span className="bg-amber-400 text-stone-900 font-bold uppercase tracking-wider px-2 py-0.5 rounded text-[10px]">
          Special Offer
        </span>
        <span className="text-[11px] sm:text-xs">
          1 Dress @ <strong>₹1,100</strong> • <strong>BUY 2 AT ₹1,799 &amp; GET 1 FREE!</strong> (Automatically applied at checkout)
        </span>
      </div>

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

              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-2xl tracking-[0.12em] font-semibold text-stone-900 leading-none">
                  {storeName}
                </span>
                <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.25em] text-[#8B5A2B] font-medium mt-1">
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
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-pink-500/10 text-pink-700 hover:bg-pink-500/20 transition text-xs font-semibold border border-pink-500/20"
                title="Follow on Instagram"
              >
                <InstagramIcon className="w-4 h-4 text-[#E1306C]" />
                <span>Instagram</span>
              </a>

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
        instagramUrl={instagramUrl}
      />
    </>
  );
}

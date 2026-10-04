"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MessageCircle, Menu, X, ShoppingBag, ArrowRight } from "lucide-react";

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
  const [menuOpen, setMenuOpen] = useState(false);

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
    { name: "About Us", href: "/#about" },
  ];

  const generalWhatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    `Hi ${storeName}, I would like to inquire about your collection.`
  )}`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#FAF9F6]/95 backdrop-blur-md shadow-xs border-b border-stone-200/80 py-3"
            : "bg-[#FAF9F6] border-b border-stone-200/50 py-3.5 sm:py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left Side: Brand Logo Image + Typography */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-stone-200 shadow-sm shrink-0 group-hover:scale-105 transition-transform duration-300">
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
                <span className="font-serif text-xl sm:text-2xl tracking-[0.18em] font-medium text-stone-900 leading-none">
                  SANVI
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-stone-400 font-medium mt-1">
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

            {/* Right Side: Burger Menu Icon */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2.5 rounded-xl text-stone-800 hover:text-[#8B5A2B] hover:bg-stone-100 transition border border-stone-200/80 shadow-xs"
                aria-label="Open menu"
              >
                {menuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-out Menu Drawer (Mobile & Desktop) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
            onClick={() => setMenuOpen(false)}
          />

          {/* Drawer Content */}
          <div className="relative w-full max-w-sm bg-[#FAF9F6] h-full shadow-2xl flex flex-col justify-between p-6 z-10 animate-in slide-in-from-right duration-300">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-6 border-b border-stone-200">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-stone-200 shrink-0">
                    <Image
                      src="/logo.png"
                      alt="Logo"
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="font-serif text-lg tracking-widest text-stone-900 block leading-none">
                      SANVI
                    </span>
                    <span className="text-[8px] uppercase tracking-widest text-stone-400">
                      Online Clothing
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="p-2 rounded-xl text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="mt-8 space-y-4">
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-3 px-3 rounded-xl font-serif text-xl text-stone-800 hover:text-[#8B5A2B] hover:bg-stone-100/60 transition group"
                >
                  <span>Home</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
                <Link
                  href="/shop"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-3 px-3 rounded-xl font-serif text-xl text-stone-800 hover:text-[#8B5A2B] hover:bg-stone-100/60 transition group"
                >
                  <span>Collection &amp; Catalog</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
                <Link
                  href="/#about"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-3 px-3 rounded-xl font-serif text-xl text-stone-800 hover:text-[#8B5A2B] hover:bg-stone-100/60 transition group"
                >
                  <span>About Us</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </nav>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-stone-200 space-y-3">
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#128C7E] text-white font-medium text-sm shadow-md transition"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>

              <Link
                href="/admin/login"
                onClick={() => setMenuOpen(false)}
                className="block text-center text-xs text-stone-400 hover:text-stone-700 transition py-1"
              >
                Store Manager Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

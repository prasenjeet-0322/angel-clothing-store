"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Menu, X, Sparkles, ShoppingBag } from "lucide-react";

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const generalWhatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi ${storeName}, I would like to inquire about your collection.`
  )}`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#FAF9F6]/90 backdrop-blur-md shadow-sm border-b border-stone-200/60 py-3.5"
            : "bg-[#FAF9F6] border-b border-stone-200/40 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-stone-700 hover:text-stone-900 transition"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Left Nav (Desktop) */}
            <nav className="hidden lg:flex items-center gap-8">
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

            {/* Center Brand Logo */}
            <Link href="/" className="flex flex-col items-center group">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#8B5A2B] opacity-80 group-hover:rotate-12 transition-transform duration-300" />
                <span className="font-serif text-2xl md:text-3xl tracking-[0.2em] font-medium text-stone-900">
                  SANVI
                </span>
              </div>
              <span className="text-[9px] uppercase tracking-[0.35em] text-stone-400 font-medium -mt-0.5">
                Clothing Store
              </span>
            </Link>

            {/* Right Action: WhatsApp CTA */}
            <div className="flex items-center gap-3">
              <Link
                href="/shop"
                className="hidden sm:flex items-center gap-1.5 text-xs uppercase tracking-widest text-stone-700 hover:text-[#8B5A2B] font-medium transition py-2 px-3"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop All</span>
              </Link>
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#128C7E] hover:bg-[#075E54] text-white text-xs font-medium tracking-wide shadow-sm transition-all hover:scale-105"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span className="hidden sm:inline">WhatsApp Us</span>
                <span className="sm:hidden">Chat</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#FAF9F6] animate-in fade-in duration-200">
          <div className="p-5 flex items-center justify-between border-b border-stone-200">
            <span className="font-serif text-xl tracking-widest text-stone-900">SANVI</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-stone-600 hover:text-stone-900"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex-1 p-6 flex flex-col justify-between">
            <nav className="space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block font-serif text-2xl text-stone-800 hover:text-[#8B5A2B] transition"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="block font-serif text-2xl text-stone-800 hover:text-[#8B5A2B] transition"
              >
                View Catalog
              </Link>
            </nav>

            <div className="pt-6 border-t border-stone-200 space-y-3">
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#128C7E] text-white font-medium text-sm shadow-md"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>
              <p className="text-center text-xs text-stone-400">
                Direct customer assistance & order placement
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

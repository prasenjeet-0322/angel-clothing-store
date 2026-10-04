import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageCircle, MapPin, Globe } from "lucide-react";
import { SiteSettings } from "@/types/database";

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const whatsappUrl = `https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(
    `Hi ${settings.store_name}, I have an enquiry.`
  )}`;

  return (
    <footer className="bg-[#1C1917] text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-stone-800/80">
          {/* Brand Info */}
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-stone-700 shrink-0">
                <Image
                  src="/logo.png"
                  alt="Saanvi Logo"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <span className="font-serif text-2xl tracking-[0.2em] text-white">
                SANVI
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              {settings.about_text ||
                "Handcrafted luxury ethnic wear celebrating timeless heritage weaves, artisanal embroidery, and bespoke silhouettes."}
            </p>
            <div className="pt-1 flex items-center gap-3">
              {settings.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-stone-800 hover:bg-[#8B5A2B] text-stone-300 hover:text-white flex items-center justify-center transition"
                  title="Follow us on Instagram"
                >
                  <Globe className="w-4 h-4" />
                </a>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-stone-800 hover:bg-[#128C7E] text-stone-300 hover:text-white flex items-center justify-center transition"
                title="Chat on WhatsApp"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold">
              Explore
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white transition">
                  Our Story
                </Link>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  Order on WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* How It Works */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold">
              How Ordering Works
            </h4>
            <div className="space-y-2.5 text-xs text-stone-400">
              <div className="flex items-start gap-2">
                <span className="font-mono text-[#C5A059] font-bold">01.</span>
                <span>Browse our curated collection online.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono text-[#C5A059] font-bold">02.</span>
                <span>Select your size &amp; color preference.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono text-[#C5A059] font-bold">03.</span>
                <span>Tap &quot;Order on WhatsApp&quot; to message our team directly.</span>
              </div>
            </div>
          </div>

          {/* Contact & Store Address */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold">
              Boutique Location
            </h4>
            <div className="space-y-2 text-xs text-stone-400">
              {settings.address && (
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#8B5A2B] shrink-0 mt-0.5" />
                  <span>{settings.address}</span>
                </div>
              )}
              <div className="flex items-center gap-2 pt-1">
                <MessageCircle className="w-4 h-4 text-[#128C7E] shrink-0" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white font-mono"
                >
                  +{settings.whatsapp_number}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} {settings.store_name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/admin/login"
              className="text-stone-500 hover:text-stone-300 transition text-[11px]"
            >
              Store Manager Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

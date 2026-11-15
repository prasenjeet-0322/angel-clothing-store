import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { InstagramIcon } from "@/components/common/InstagramIcon";
import { SiteSettings } from "@/types/database";

interface FooterProps {
  settings: SiteSettings;
}

const INSTAGRAM_URL =
  "https://www.instagram.com/angel_woman_kids_store?vrfl=M2k0eGMwMjdjdjY2";
const STORE_ADDRESS =
  "Baraf Khana, Plot No 27, Gurudwara Rd, Sadar Bazar, Civil Lines, Gurugram, Haryana 122001";
const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Libas,+Baraf+Khana,+Plot+No+27,+Gurudwara+Rd,+Sadar+Bazar,+Civil+Lines,+Gurugram,+Haryana+122001";

export function Footer({ settings }: FooterProps) {
  const cleanNumber = (settings.whatsapp_number || "918005569950").replace(
    /[^0-9]/g,
    ""
  );
  const whatsappUrl = `https://wa.me/918005569950?text=${encodeURIComponent("hey what's the pric eof this webiste ?")}`;

  const instagramLink = settings.instagram_url || INSTAGRAM_URL;
  const storeAddress = settings.address || STORE_ADDRESS;

  return (
    <footer className="bg-[#1C1917] text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-stone-800/80">
          {/* Brand Info */}
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-3">
              <span className="font-serif text-2xl tracking-[0.12em] font-semibold text-white">
                {settings.store_name || "Angel clothing store"}
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              {settings.store_name || "Angel clothing store"} brings you everyday elegance. Special offer: 1 Dress @ ₹1,100, or Buy 2 at ₹1,799 &amp; Get 1 FREE! Good quality fabric, comfortable fit, all sizes available.
            </p>

            {/* Social Icons */}
            <div className="pt-1 flex items-center gap-3">
              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-[#E1306C] text-stone-300 hover:text-white flex items-center justify-center transition shadow-xs"
                title="Follow us on Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-[#25D366] text-stone-300 hover:text-white flex items-center justify-center transition shadow-xs"
                title="Chat on WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation (No "Our Story" / "About Us") */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs">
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
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5 text-emerald-400 font-medium"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>Order on WhatsApp</span>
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
                <span>Browse our pure cotton collection online.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono text-[#C5A059] font-bold">02.</span>
                <span>Select your favorite suits &amp; kurti designs.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono text-[#C5A059] font-bold">03.</span>
                <span>Tap &quot;Order on WhatsApp&quot; — all sizes &amp; colors discussed with our team.</span>
              </div>
            </div>
          </div>

          {/* Store Location & Map of Libas */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Visit Our Boutique</span>
            </h4>
            <p className="text-xs text-stone-400 leading-relaxed">
              {storeAddress}
            </p>
            <div className="pt-1">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#C5A059] hover:text-white transition font-medium underline underline-offset-4"
              >
                <span>📍 View on Google Maps (Map of Libas)</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} {settings.store_name || "Angel clothing store"}. All rights reserved.</p>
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

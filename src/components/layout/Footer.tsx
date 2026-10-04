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
  "https://www.instagram.com/sanvi_cllothing_store?stkn=M2xrMWE3bXVvMWZm";
const STORE_ADDRESS =
  "Chairman Kandasamy Nagar, No. 78A, 3rd St, Palayakadu, Tiruppur, Tamil Nadu 641601";

export function Footer({ settings }: FooterProps) {
  const cleanNumber = (settings.whatsapp_number || "917240302469").replace(
    /[^0-9]/g,
    ""
  );
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    `Hi ${settings.store_name || "Sanvi Clothing Store"}, I have an enquiry.`
  )}`;

  const instagramLink = settings.instagram_url || INSTAGRAM_URL;
  const storeAddress = settings.address || STORE_ADDRESS;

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
                  alt="Sanvi Logo"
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
                "Sanvi Clothing Store brings you everyday elegance with pure cotton collections at flat ₹550. Good quality fabric, comfortable fit, all sizes available."}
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

          {/* Boutique Location */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold">
              Boutique Location
            </h4>
            <div className="space-y-2.5 text-xs text-stone-400">
              <div className="flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#8B5A2B] shrink-0 mt-0.5" />
                <span>{storeAddress}</span>
              </div>
              <div className="flex items-center gap-2 pt-1.5">
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white font-mono text-xs text-stone-300"
                >
                  +{cleanNumber}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} {settings.store_name || "Sanvi Clothing Store"}. All rights reserved.</p>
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

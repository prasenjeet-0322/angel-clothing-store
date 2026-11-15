"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

interface HeroSectionProps {
  heading: string;
  subheading: string;
  whatsappNumber: string;
  storeName: string;
  images?: string[];
}

const DEFAULT_HERO_IMAGES = [
  "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.40.jpeg",
  "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.45.jpeg",
  "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.33.jpeg",
  "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.30.jpeg",
  "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.37.jpeg",
  "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.48.jpeg",
  "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.51.jpeg",
  "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.35.jpeg",
  "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.42.jpeg",
  "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.53.jpeg",
];

export function HeroSection({
  heading,
  subheading,
  whatsappNumber,
  storeName,
  images = DEFAULT_HERO_IMAGES,
}: HeroSectionProps) {
  const [mobileSlide, setMobileSlide] = useState(0);

  const heroList = images && images.length >= 6 ? images : DEFAULT_HERO_IMAGES;
  // Double list to create a seamless infinite loop on desktop
  const displayItems = [...heroList, ...heroList];

  // Smooth automatic transition on mobile every 3.5 seconds
  useEffect(() => {
    if (!heroList || heroList.length <= 1) return;
    const interval = setInterval(() => {
      setMobileSlide((prev) => (prev + 1) % heroList.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [heroList.length]);

  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappGeneralUrl = `https://wa.me/918005569950?text=${encodeURIComponent("hey what's the pric eof this webiste ?")}`;

  return (
    <>
      {/* 1. MOBILE VIEW ONLY: Big hero image with smooth crossfade transition */}
      <div className="relative md:hidden min-h-[82vh] flex flex-col justify-end px-5 pb-8 pt-16 overflow-hidden bg-[#181615]">
        {/* Fullscreen background images with smooth transition */}
        <div className="absolute inset-0 z-0">
          {heroList.map((src, idx) => {
            const isActive = idx === mobileSlide;
            return (
              <div
                key={src + idx}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <Image
                  src={src}
                  alt={`${storeName} pure cotton hero ${idx + 1}`}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className={`object-cover object-top transition-transform duration-[3500ms] ease-out ${
                    isActive ? "scale-105" : "scale-100"
                  }`}
                />
              </div>
            );
          })}
          {/* Subtle gradient so text is clear and readable while dress is prominent */}
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#181615] via-[#181615]/70 to-[#181615]/30" />
        </div>

        {/* Content over big hero image (Tag Removed) */}
        <div className="relative z-30 space-y-4 text-center">
          <h1 className="font-serif text-3xl font-normal tracking-tight text-white leading-tight drop-shadow-md">
            {heading || "Exclusive Designer Collections"}
          </h1>

          <p className="text-xs text-stone-200 max-w-sm mx-auto leading-relaxed font-light drop-shadow">
            {subheading ||
              "1 Dress @ ₹1,100 | Special Offer: Buy 2 at ₹1,799 & Get 1 Free! Good quality fabric / all sizes available. Discuss details and order directly on WhatsApp."}
          </p>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col gap-2.5 w-full max-w-xs mx-auto">
            <Link
              href="/shop"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#8B5A2B] hover:bg-[#724822] text-white text-xs uppercase tracking-widest font-semibold rounded-full shadow-lg transition active:scale-95"
            >
              <span>Explore Full Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <a
              href={whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-xs uppercase tracking-widest font-semibold rounded-full border border-white/30 transition active:scale-95"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>Order via WhatsApp</span>
            </a>
          </div>

          {/* Value Badges */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 text-[11px] text-stone-300">
            <div className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>1 Dress: ₹1,100</span>
            </div>
            <div className="flex items-center gap-1 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-400/30 text-amber-300 font-semibold">
              <span>🔥 Buy 2 @ ₹1,799 + 1 FREE</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>Prepaid Only (No COD)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. DESKTOP VIEW ONLY: Centered Typography + 6-7 Images in Row Continuous Autoscroll Loop */}
      <section className="hidden md:block relative overflow-hidden bg-[#181615] text-white pt-14 lg:pt-16 pb-16 lg:pb-20">
        {/* Background ambient lighting */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute -top-40 left-1/4 w-[36rem] h-[36rem] bg-[#8B5A2B] rounded-full blur-3xl" />
          <div className="absolute -bottom-40 right-1/4 w-[36rem] h-[36rem] bg-[#724822] rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center space-y-6">
          {/* Headline (Tag Removed) */}
          <h1 className="font-serif text-4xl lg:text-6xl font-normal tracking-tight text-white leading-[1.15] max-w-4xl mx-auto">
            {heading || "Exclusive Designer Collections"}
          </h1>

          {/* Subtitle */}
          <p className="text-base lg:text-lg text-stone-300 max-w-2xl mx-auto leading-relaxed font-light">
            {subheading ||
              "1 Dress @ ₹1,100 | Special Offer: Buy 2 at ₹1,799 & Get 1 Free! Good quality fabric / all sizes available. Discuss details and order directly on WhatsApp."}
          </p>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center justify-center gap-4 max-w-none mx-auto w-full">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#8B5A2B] hover:bg-[#724822] text-white text-xs uppercase tracking-widest font-semibold rounded-full shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              <span>Explore Full Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs uppercase tracking-widest font-semibold rounded-full border border-white/25 transition-all hover:scale-105 active:scale-95"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>Order via WhatsApp</span>
            </a>
          </div>

          {/* Quick Selling Points */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs text-stone-300">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
              <span>1 Dress: ₹1,100</span>
            </div>
            <div className="flex items-center gap-1.5 bg-amber-500/20 px-3 py-1 rounded-full border border-amber-400/40 text-amber-300 font-semibold">
              <span>🔥 Buy 2 @ ₹1,799 + 1 FREE</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
              <span>Prepaid Orders (COD Not Available)</span>
            </div>
          </div>
        </div>

        {/* Continuous Autoscroll Carousel: 6-7 visible images in desktop view */}
        <div className="relative mt-14 w-full overflow-hidden">
          {/* Soft edge gradient fades for cinematic infinite scroll */}
          <div className="absolute inset-y-0 left-0 w-24 lg:w-32 bg-gradient-to-r from-[#181615] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 lg:w-32 bg-gradient-to-l from-[#181615] to-transparent z-10 pointer-events-none" />

          <div className="hero-carousel-track flex gap-4 px-4">
            {displayItems.map((src, idx) => (
              <Link
                key={`${src}-${idx}`}
                href="/shop"
                className="relative shrink-0 rounded-2xl overflow-hidden aspect-[3/4] w-48 lg:w-[215px] xl:w-[225px] bg-stone-900 border border-white/10 shadow-lg group transition-all duration-300 hover:scale-105 hover:border-[#C5A880]/60 hover:shadow-2xl hover:z-20"
              >
                <Image
                  src={src}
                  alt={`${storeName} pure cotton collection item`}
                  fill
                  sizes="(max-width: 1024px) 192px, 225px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority={idx < 7}
                />

                {/* Bottom Price & Info Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-stone-950/90 via-stone-950/60 to-transparent flex flex-col items-center">
                  <span className="text-xs font-semibold text-white tracking-wide">
                    ₹1,100
                  </span>
                  <span className="text-[9px] text-amber-300 uppercase tracking-wider font-semibold">
                    Buy 2 @ ₹1,799 + 1 Free
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}



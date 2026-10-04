"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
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
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappGeneralUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    `Hi ${storeName}, I am visiting your store and would like to place an order.`
  )}`;

  const heroList = images && images.length >= 6 ? images : DEFAULT_HERO_IMAGES;
  // Double list to create a seamless infinite loop
  const displayItems = [...heroList, ...heroList];

  return (
    <section className="relative overflow-hidden bg-[#181615] text-white pt-12 sm:pt-16 pb-14 sm:pb-20">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-40 left-1/4 w-[36rem] h-[36rem] bg-[#8B5A2B] rounded-full blur-3xl" />
        <div className="absolute -bottom-40 right-1/4 w-[36rem] h-[36rem] bg-[#724822] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        {/* Brand Label */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-stone-300 text-xs font-medium tracking-wider uppercase backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
          <span>Premium Tiruppur Collection</span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-[1.15] max-w-4xl mx-auto">
          {heading || "Pure Cotton Collections at ₹550"}
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base lg:text-lg text-stone-300 max-w-2xl mx-auto leading-relaxed font-light">
          {subheading ||
            "Good quality / pure cotton / all sizes available. Discuss details and order directly on WhatsApp."}
        </p>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto w-full">
          <Link
            href="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 bg-[#8B5A2B] hover:bg-[#724822] text-white text-xs uppercase tracking-widest font-semibold rounded-full shadow-lg transition-all hover:scale-105 active:scale-95"
          >
            <span>Explore Full Collection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href={whatsappGeneralUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs uppercase tracking-widest font-semibold rounded-full border border-white/25 transition-all hover:scale-105 active:scale-95"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
            <span>Order via WhatsApp</span>
          </a>
        </div>

        {/* Quick Selling Points */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs text-stone-300">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
            <span>100% Pure Cotton</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
            <span>Flat ₹550 Price</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
            <span>All Sizes Available</span>
          </div>
        </div>
      </div>

      {/* Continuous Autoscroll Carousel: 6-7 visible images in desktop view */}
      <div className="relative mt-12 sm:mt-14 w-full overflow-hidden">
        {/* Soft edge gradient fades for cinematic infinite scroll */}
        <div className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#181615] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#181615] to-transparent z-10 pointer-events-none" />

        <div className="hero-carousel-track flex gap-3.5 sm:gap-4.5 px-4">
          {displayItems.map((src, idx) => (
            <Link
              key={`${src}-${idx}`}
              href="/shop"
              className="relative shrink-0 rounded-2xl overflow-hidden aspect-[3/4] w-36 sm:w-44 md:w-48 lg:w-[210px] xl:w-[220px] bg-stone-900 border border-white/10 shadow-lg group transition-all duration-300 hover:scale-105 hover:border-[#C5A880]/60 hover:shadow-2xl hover:z-20"
            >
              <Image
                src={src}
                alt={`${storeName} pure cotton collection item`}
                fill
                sizes="(max-width: 640px) 144px, (max-width: 1024px) 192px, 220px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority={idx < 7}
              />

              {/* Bottom Price & Info Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-2 sm:p-2.5 bg-gradient-to-t from-stone-950/90 via-stone-950/60 to-transparent flex flex-col items-center">
                <span className="text-[11px] sm:text-xs font-semibold text-white tracking-wide">
                  ₹550
                </span>
                <span className="text-[8px] sm:text-[9px] text-[#C5A880] uppercase tracking-wider font-light">
                  Pure Cotton
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}



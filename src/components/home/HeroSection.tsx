"use client";

import React, { useState, useEffect } from "react";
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
];

export function HeroSection({
  heading,
  subheading,
  whatsappNumber,
  storeName,
  images = DEFAULT_HERO_IMAGES,
}: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Smooth automatic transition every 3.5 seconds
  useEffect(() => {
    if (!images || images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [images]);

  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappGeneralUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    `Hi ${storeName}, I am visiting your store and would like to place an order.`
  )}`;

  const heroImages = images && images.length >= 3 ? images.slice(0, 3) : DEFAULT_HERO_IMAGES;

  return (
    <section className="relative overflow-hidden bg-[#181615] text-white py-12 sm:py-16 lg:py-20">
      {/* Subtle ambient glow in background based on active image */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#8B5A2B] rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#724822] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-stone-300 text-xs font-medium tracking-wider uppercase backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>Premium Tiruppur Collection</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-[1.15]">
              {heading || "Pure Cotton Collections at ₹550"}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-stone-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              {subheading ||
                "Good quality / pure cotton / all sizes available. Discuss details and order directly on WhatsApp."}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <Link
                href="/shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:px-8 sm:py-4 bg-[#8B5A2B] hover:bg-[#724822] text-white text-xs uppercase tracking-widest font-semibold rounded-full shadow-lg transition-all hover:scale-105 active:scale-95"
              >
                <span>Explore Full Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:px-8 sm:py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs uppercase tracking-widest font-semibold rounded-full border border-white/25 transition-all hover:scale-105 active:scale-95"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>Order via WhatsApp</span>
              </a>
            </div>

            {/* Quick Selling Points */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-stone-300">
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

          {/* Right Column: 3 Image Cards with smooth auto-transition */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="flex items-center justify-center gap-3 sm:gap-4 w-full py-2">
              {heroImages.map((src, idx) => {
                const isActive = idx === currentSlide;
                return (
                  <Link
                    key={src + idx}
                    href="/shop"
                    onClick={() => setCurrentSlide(idx)}
                    className={`relative rounded-2xl overflow-hidden aspect-[3/4] transition-all duration-700 block group shadow-lg ${
                      isActive
                        ? "w-32 sm:w-44 lg:w-44 xl:w-48 ring-2 ring-[#C5A880] scale-105 -translate-y-2 z-20 shadow-2xl"
                        : "w-24 sm:w-32 lg:w-32 xl:w-36 opacity-75 hover:opacity-100 hover:scale-102 z-10"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`${storeName} pure cotton dress ${idx + 1}`}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 640px) 30vw, (max-width: 1024px) 33vw, 200px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Gradient overlay on bottom */}
                    <div className="absolute inset-x-0 bottom-0 p-2 sm:p-2.5 bg-gradient-to-t from-stone-950/90 via-stone-950/50 to-transparent flex flex-col items-center">
                      <span className="text-[10px] sm:text-xs font-semibold text-white tracking-wide">
                        ₹550
                      </span>
                      <span className="text-[8px] sm:text-[9px] text-[#C5A880] uppercase tracking-wider font-light">
                        Pure Cotton
                      </span>
                    </div>

                    {/* Active indicator badge */}
                    {isActive && (
                      <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full bg-[#8B5A2B] text-white text-[9px] font-semibold tracking-wider uppercase shadow">
                        Featured
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
            <p className="text-[11px] text-stone-400 mt-3 text-center">
              Tap any photo to view full pure cotton catalog
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}


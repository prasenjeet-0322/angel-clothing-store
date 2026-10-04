"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

  // Smooth automatic transition every 4.5 seconds
  useEffect(() => {
    if (!images || images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [images]);

  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappGeneralUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    `Hi ${storeName}, I am visiting your store and would like to place an order.`
  )}`;

  return (
    <section className="relative overflow-hidden bg-stone-950 text-white min-h-[78vh] sm:min-h-[82vh] flex items-center justify-center">
      {/* Background Images with Cross-Dissolve Transition */}
      <div className="absolute inset-0 z-0">
        {images.map((src, idx) => {
          const isActive = idx === currentSlide;
          return (
            <div
              key={src + idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={src}
                alt={`${storeName} hero visual ${idx + 1}`}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover object-top opacity-50 transition-transform duration-[4500ms] ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
              />
            </div>
          );
        })}

        {/* Cinematic dark gradient overlays for maximum text legibility */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-stone-950 via-stone-950/50 to-stone-950/65" />
      </div>

      {/* Hero Content (Tag Removed) */}
      <div className="relative z-30 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white leading-[1.15] max-w-3xl mx-auto drop-shadow-md">
          {heading || "Pure Cotton Collections at ₹550"}
        </h1>

        <p className="mt-4 sm:mt-6 text-xs sm:text-base md:text-lg text-stone-200 max-w-xl mx-auto leading-relaxed font-light drop-shadow-sm">
          {subheading ||
            "Good quality / pure cotton / all sizes available. Discuss details and order directly on WhatsApp."}
        </p>

        {/* Action Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto w-full">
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
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:px-8 sm:py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs uppercase tracking-widest font-semibold rounded-full border border-white/30 transition-all hover:scale-105 active:scale-95"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
            <span>Order via WhatsApp</span>
          </a>
        </div>

        {/* Slide Indicators */}
        {images.length > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8 sm:mt-10">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Jump to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  currentSlide === idx
                    ? "w-8 bg-white shadow-sm"
                    : "w-2 bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

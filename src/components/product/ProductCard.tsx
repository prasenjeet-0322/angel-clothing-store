"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { Product } from "@/types/database";

interface ProductCardProps {
  product: Product;
  whatsappNumber?: string;
  storeName?: string;
}

export function ProductCard({
  product,
  whatsappNumber = "+91 80055 69950",
  storeName = "Angel clothing store",
}: ProductCardProps) {
  // Use only the actual real images belonging to this product — strictly no extra placeholders
  const displayImages =
    product.images && product.images.length > 0
      ? product.images.map((img) => img.url)
      : ["/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.27.jpeg"];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Animate images slowly one by one in a gentle smooth fade flow
  useEffect(() => {
    if (displayImages.length <= 1) return;

    // Slight stagger based on product id so cards don't all flip at the exact same millisecond
    const rawIdNum = parseInt(product.id.replace(/\D/g, "") || "0", 10);
    const initialDelay = (rawIdNum % 4) * 700;

    let intervalId: NodeJS.Timeout;
    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % displayImages.length);
      }, 3500); // 3.5s gentle slow fade interval
    }, initialDelay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [displayImages.length, product.id]);

  const hasDiscount =
    product.compare_at_price && product.compare_at_price > product.price;

  const discountPercent = hasDiscount
    ? Math.round(
        ((product.compare_at_price! - product.price) / product.compare_at_price!) *
          100
      )
    : 0;

  return (
    <div
      className="group flex flex-col bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-stone-200/70 hover:border-stone-300 transition-all duration-300 hover:shadow-md hover:shadow-stone-200/40"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Container with Slow Fade Flow */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[3/4] overflow-hidden bg-stone-100 block"
      >
        {displayImages.map((imageUrl, idx) => {
          const isActive = idx === currentIndex;
          return (
            <Image
              key={`${imageUrl}-${idx}`}
              src={imageUrl}
              alt={`${product.name} view ${idx + 1}`}
              fill
              unoptimized={imageUrl.startsWith("data:")}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              priority={idx === 0}
              className={`object-cover transition-all duration-1000 ease-in-out absolute inset-0 group-hover:scale-105 ${
                isActive ? "opacity-100 z-1" : "opacity-0 z-0 pointer-events-none"
              }`}
            />
          );
        })}

        {/* Badges Overlay */}
        <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 flex flex-col gap-1 z-10">
          {!product.in_stock ? (
            <span className="px-2 py-0.5 rounded-full bg-stone-900/90 text-white text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase backdrop-blur-sm shadow-xs">
              Sold Out
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-full bg-amber-600 text-white text-[9px] sm:text-[10px] font-bold tracking-wider uppercase shadow-xs">
              Buy 2 @ ₹1,799 + 1 FREE
            </span>
          )}
          {hasDiscount && product.in_stock && (
            <span className="px-2 py-0.5 rounded-full bg-[#8B5A2B] text-white text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase shadow-xs">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Dots indicator strictly matching the actual count of images (only shown if > 1) */}
        {displayImages.length > 1 && (
          <div className="absolute bottom-2 inset-x-0 z-10 flex items-center justify-center gap-1.5 pointer-events-none">
            {displayImages.map((_, idx) => (
              <span
                key={idx}
                className={`h-1 rounded-full transition-all duration-500 shadow-sm ${
                  currentIndex === idx
                    ? "w-4 bg-white"
                    : "w-1 bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </Link>

      {/* Product Details */}
      <div className="p-2.5 sm:p-3.5 flex flex-col flex-1 justify-between gap-2">
        <div>
          <Link href={`/product/${product.slug}`} className="block group-hover:text-[#8B5A2B] transition-colors">
            <h3 className="font-serif text-sm sm:text-base font-medium text-stone-900 line-clamp-1 leading-snug">
              {product.name}
            </h3>
          </Link>

          {/* Caption */}
          <p className="text-[10px] sm:text-[11px] text-stone-500 mt-0.5 line-clamp-1 font-light">
            {product.description || "Good quality / pure cotton / all sizes available"}
          </p>
        </div>

        <div className="flex items-center justify-between pt-1.5 border-t border-stone-100 gap-1.5">
          <div>
            <div className="font-serif text-sm sm:text-base font-semibold text-stone-900 leading-none">
              ₹1,100
            </div>
            <div className="text-[10px] text-amber-700 font-medium mt-0.5">
              Buy 2 @ ₹1,799 + 1 Free
            </div>
            {hasDiscount && (
              <span className="text-[10px] sm:text-xs text-stone-400 line-through">
                ₹{product.compare_at_price!.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <Link
            href={`/product/${product.slug}`}
            className={`px-2 py-1 sm:px-2.5 sm:py-1 rounded-lg text-[10px] sm:text-xs font-medium transition flex items-center shrink-0 ${
              product.in_stock
                ? "bg-[#FAF9F6] border border-stone-200 text-stone-800 hover:bg-[#8B5A2B] hover:text-white hover:border-[#8B5A2B]"
                : "bg-stone-100 text-stone-400 cursor-not-allowed pointer-events-none"
            }`}
          >
            <span className="flex items-center gap-1">
              <WhatsAppIcon className="w-3 h-3 text-[#25D366]" />
              <span>{product.in_stock ? "Order" : "Sold"}</span>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

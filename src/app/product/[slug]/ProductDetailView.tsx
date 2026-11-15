"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MessageCircle,
  Share2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Truck,
  Sparkles,
  Scissors,
  CheckCircle2,
} from "lucide-react";
import { Product, SiteSettings } from "@/types/database";
import { useToast } from "@/components/ui/toast";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

interface ProductDetailViewProps {
  product: Product;
  settings: SiteSettings;
  relatedProducts: Product[];
}

export function ProductDetailView({
  product,
  settings,
  relatedProducts,
}: ProductDetailViewProps) {
  const { success: toastSuccess } = useToast();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [productPageUrl, setProductPageUrl] = useState("");

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [
          {
            url: "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.27.jpeg",
            order: 0,
            alt: product.name,
          },
        ];

  useEffect(() => {
    if (typeof window !== "undefined") {
      setProductPageUrl(window.location.href);
    }
  }, []);

  const price = 99;
  const totalPrice = (price * quantity).toLocaleString("en-IN");
  const caption =
    product.description || "Good quality / pure cotton / all sizes available";

  // WhatsApp Order Handler
  const handleWhatsAppOrder = () => {
    const cleanNumber = settings.whatsapp_number.replace(/[^0-9]/g, "");
    const pageUrl =
      productPageUrl ||
      `https://demo-fashion-store.vercel.app/product/${product.slug}`;

    // Clean, direct WhatsApp order message
    const message = "hey what's the pric eof this webiste ?";

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/918005569950?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
  };

  // Share Link
  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} | ₹${price}`,
          text: `${caption} - Order at ${settings.store_name}`,
          url,
        });
      } catch {
        // cancelled
      }
    } else {
      navigator.clipboard.writeText(url);
      toastSuccess("Link copied to clipboard!");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-stone-500 mb-8 font-light">
        <Link href="/" className="hover:text-stone-900 transition">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-stone-900 transition">
          Collection
        </Link>
        <span>/</span>
        <span className="text-stone-900 truncate max-w-[200px] sm:max-w-xs font-normal">
          {product.name}
        </span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left Column: Image Gallery (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
          {/* Thumbnails Rail (Desktop / Side) */}
          {images.length > 1 && (
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto max-h-[640px] no-scrollbar shrink-0">
              {images.map((img, idx) => (
                <button
                  key={img.url + idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-16 h-20 md:w-20 md:h-24 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                    activeImageIndex === idx
                      ? "border-[#8B5A2B] ring-2 ring-[#8B5A2B]/20"
                      : "border-stone-200 hover:border-stone-400 opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={`${product.name} photo ${idx + 1}`}
                    fill
                    unoptimized={img.url.startsWith("data:")}
                    className="object-cover transition-opacity duration-300"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Main Active Photo */}
          <div className="relative flex-1 aspect-[3/4] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-sm group">
            {images.map((img, idx) => (
              <Image
                key={img.url + idx}
                src={img.url}
                alt={`${product.name} view ${idx + 1}`}
                fill
                priority={idx === 0}
                unoptimized={img.url.startsWith("data:")}
                sizes="(max-width: 1024px) 100vw, 60vw"
                className={`object-cover transition-opacity duration-700 ease-in-out absolute inset-0 ${
                  activeImageIndex === idx ? "opacity-100 z-1" : "opacity-0 z-0 pointer-events-none"
                }`}
              />
            ))}

            {/* In-Stock or Sold-out Badge */}
            <div className="absolute top-4 left-4 z-10">
              {!product.in_stock ? (
                <span className="px-3 py-1 rounded-full bg-stone-950/90 text-white text-xs font-semibold tracking-wider uppercase backdrop-blur-sm shadow-md">
                  Sold Out
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full bg-[#128C7E] text-white text-xs font-semibold tracking-wider uppercase shadow-md flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> In Stock
                </span>
              )}
            </div>

            {/* Mobile / Hover Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveImageIndex((prev) =>
                      prev === 0 ? images.length - 1 : prev - 1
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-stone-800 flex items-center justify-center shadow-md backdrop-blur-sm transition opacity-80 md:opacity-0 group-hover:opacity-100"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setActiveImageIndex((prev) =>
                      prev === images.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-stone-800 flex items-center justify-center shadow-md backdrop-blur-sm transition opacity-80 md:opacity-0 group-hover:opacity-100"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Mobile Dot Indicators */}
                <div className="absolute bottom-4 inset-x-0 flex items-center justify-center gap-1.5 z-10 md:hidden">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        activeImageIndex === idx
                          ? "w-6 bg-[#8B5A2B]"
                          : "w-1.5 bg-white/70"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right Column: Details & WhatsApp Action (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            {/* Title & Share */}
            <div>
              <div className="flex items-start justify-between gap-4">
                <h1 className="font-serif text-3xl sm:text-4xl text-stone-900 leading-tight">
                  {product.name}
                </h1>
                <button
                  type="button"
                  onClick={handleShare}
                  className="p-2.5 rounded-full border border-stone-200 text-stone-500 hover:text-stone-900 hover:bg-stone-50 transition shrink-0"
                  title="Share link"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              {/* Fixed Flat Price (₹99) */}
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-serif text-4xl font-semibold text-[#8B5A2B]">
                  ₹{totalPrice}
                </span>
                {quantity > 1 && (
                  <span className="text-xs text-stone-400 font-mono">
                    (₹{price} per piece)
                  </span>
                )}
              </div>
            </div>

            {/* Quality Caption Banner */}
            <div className="bg-[#FAF9F6] border border-[#8B5A2B]/20 rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-[#8B5A2B] font-semibold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Product Highlights</span>
              </div>
              <p className="text-base text-stone-900 font-medium font-serif leading-snug">
                {caption}
              </p>
              <p className="text-xs text-stone-500">
                All sizes, measurements, and color variations are confirmed directly on WhatsApp before dispatch.
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-semibold text-stone-900">
                Quantity
              </label>
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-stone-200 rounded-xl bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-600 hover:bg-stone-100 disabled:opacity-30 disabled:pointer-events-none transition text-base font-semibold"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-mono text-base font-semibold text-stone-900">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-600 hover:bg-stone-100 transition text-base font-semibold"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-stone-400">pieces</span>
              </div>
            </div>

            {/* Primary Order Action Button */}
            <div className="pt-2 space-y-2.5">
              {product.in_stock ? (
                <button
                  type="button"
                  onClick={handleWhatsAppOrder}
                  className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold text-base tracking-wide shadow-lg shadow-[#25D366]/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Order on WhatsApp (₹{totalPrice})</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="w-full py-4 px-6 rounded-2xl bg-stone-200 text-stone-400 font-semibold text-sm cursor-not-allowed text-center"
                >
                  Sold Out — Currently Unavailable
                </button>
              )}

              <p className="text-[11px] text-center text-stone-500">
                Tapping opens WhatsApp with the cloth photo link ready to send to our store.
              </p>
            </div>
          </div>

          {/* Boutique Service Perks */}
          <div className="bg-white border border-stone-200/70 rounded-2xl p-5 space-y-3 mt-6 shadow-xs">
            <div className="flex items-center gap-3 text-xs text-stone-700">
              <ShieldCheck className="w-4 h-4 text-[#8B5A2B] shrink-0" />
              <span>Pure Cotton &amp; Premium Fabric Guarantee</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-stone-700">
              <Scissors className="w-4 h-4 text-[#8B5A2B] shrink-0" />
              <span>All sizes available • Custom fitting confirmed on WhatsApp</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-stone-700">
              <Truck className="w-4 h-4 text-[#8B5A2B] shrink-0" />
              <span>Pan-India Courier &amp; Home Delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-12 border-t border-stone-200">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#8B5A2B] font-bold block mb-1">
                More Designs
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-stone-900">
                You May Also Like
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs uppercase tracking-widest font-semibold text-stone-700 hover:text-[#8B5A2B] transition"
            >
              View All (₹99) →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.slice(0, 4).map((rel) => {
              const relImage =
                rel.images && rel.images.length > 0
                  ? rel.images[0].url
                  : "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.27.jpeg";

              return (
                <Link
                  key={rel.id}
                  href={`/product/${rel.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-stone-200/80 hover:border-stone-300 transition shadow-sm hover:shadow-md block"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
                    <Image
                      src={relImage}
                      alt={rel.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500 blur-lg"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-serif text-base text-stone-900 group-hover:text-[#8B5A2B] transition truncate">
                      {rel.name}
                    </h4>
                    <p className="font-serif font-semibold text-[#8B5A2B] mt-1">
                      ₹99
                    </p>
                    <p className="text-[10px] text-stone-400 mt-0.5 line-clamp-1">
                      {rel.description || "Good quality / pure cotton / all sizes available"}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

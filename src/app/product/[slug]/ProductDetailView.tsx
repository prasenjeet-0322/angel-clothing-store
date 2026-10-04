"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MessageCircle,
  Share2,
  Check,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Truck,
  Sparkles,
  Scissors,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { Product, SiteSettings } from "@/types/database";
import { useToast } from "@/components/ui/toast";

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
  const { error: toastError, success: toastSuccess } = useToast();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [hasAttemptedOrder, setHasAttemptedOrder] = useState(false);
  const [productPageUrl, setProductPageUrl] = useState("");

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [
          {
            url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200",
            order: 0,
            alt: product.name,
          },
        ];

  const hasSizes = product.sizes && product.sizes.length > 0;
  const hasColors = product.colors && product.colors.length > 0;

  // Auto-select if only 1 option
  useEffect(() => {
    if (hasSizes && product.sizes.length === 1) {
      setSelectedSize(product.sizes[0]);
    }
    if (hasColors && product.colors.length === 1) {
      setSelectedColor(product.colors[0]);
    }
    if (typeof window !== "undefined") {
      setProductPageUrl(window.location.href);
    }
  }, [hasSizes, hasColors, product.sizes, product.colors]);

  const hasDiscount =
    product.compare_at_price && product.compare_at_price > product.price;

  const discountPercent = hasDiscount
    ? Math.round(
        ((product.compare_at_price! - product.price) / product.compare_at_price!) *
          100
      )
    : 0;

  // WhatsApp Order Handler
  const handleWhatsAppOrder = () => {
    setHasAttemptedOrder(true);

    if (hasSizes && !selectedSize) {
      toastError("Please choose a size before placing your order.");
      return;
    }

    if (hasColors && !selectedColor) {
      toastError("Please choose a color option before placing your order.");
      return;
    }

    const cleanNumber = settings.whatsapp_number.replace(/[^0-9]/g, "");
    const totalPrice = (product.price * quantity).toLocaleString("en-IN");

    // Exact message template required:
    // Hi [STORE NAME], I'd like to order:
    // Product: {name}
    // Size: {size}
    // Color: {color}
    // Qty: {qty}
    // Price: ₹{price}
    // Link: {product page URL}

    const sizeText = hasSizes ? selectedSize : "Standard / Free Size";
    const colorText = hasColors ? selectedColor : "As shown in photo";
    const pageUrl = productPageUrl || `https://sanvi-clothing-store.vercel.app/product/${product.slug}`;

    const message = `Hi ${settings.store_name}, I'd like to order:\nProduct: ${product.name}\nSize: ${sizeText}\nColor: ${colorText}\nQty: ${quantity}\nPrice: ₹${totalPrice}\nLink: ${pageUrl}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
  };

  // Copy or Share link
  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} | ${settings.store_name}`,
          text: `Check out ${product.name} at ${settings.store_name}`,
          url,
        });
      } catch {
        // User cancelled share
      }
    } else {
      navigator.clipboard.writeText(url);
      toastSuccess("Product link copied to clipboard!");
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
                    alt={img.alt || `${product.name} thumbnail ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Main Active Photo */}
          <div className="relative flex-1 aspect-[3/4] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-sm group">
            <Image
              src={images[activeImageIndex].url}
              alt={images[activeImageIndex].alt || product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
              {!product.in_stock && (
                <span className="px-3 py-1 rounded-full bg-stone-950/90 text-white text-xs font-semibold tracking-wider uppercase backdrop-blur-sm shadow-md">
                  Sold Out
                </span>
              )}
              {hasDiscount && product.in_stock && (
                <span className="px-3 py-1 rounded-full bg-[#8B5A2B] text-white text-xs font-semibold tracking-wider uppercase shadow-md">
                  {discountPercent}% OFF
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

        {/* Right Column: Product Details & WhatsApp Order (5 Cols) */}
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
                  title="Share product"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              {/* Price */}
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-serif text-3xl font-semibold text-stone-900">
                  ₹{(product.price * quantity).toLocaleString("en-IN")}
                </span>
                {hasDiscount && (
                  <span className="text-base text-stone-400 line-through">
                    ₹{(product.compare_at_price! * quantity).toLocaleString("en-IN")}
                  </span>
                )}
                {quantity > 1 && (
                  <span className="text-xs text-stone-400 font-mono">
                    (₹{product.price.toLocaleString("en-IN")} each)
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            {product.description && (
              <div className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light space-y-2 border-y border-stone-200/60 py-4">
                <p>{product.description}</p>
              </div>
            )}

            {/* Size Selector */}
            {hasSizes && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs uppercase tracking-widest font-semibold text-stone-900">
                    Select Size <span className="text-rose-500">*</span>
                  </label>
                  {selectedSize && (
                    <span className="text-xs text-[#8B5A2B] font-medium font-mono">
                      Selected: {selectedSize}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {product.sizes.map((sz) => {
                    const isSelected = selectedSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all ${
                          isSelected
                            ? "bg-[#8B5A2B] text-white border-[#8B5A2B] shadow-sm scale-105"
                            : "bg-white text-stone-800 border-stone-200 hover:border-stone-400"
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>

                {hasAttemptedOrder && !selectedSize && (
                  <p className="text-xs text-rose-600 flex items-center gap-1 mt-1 animate-in fade-in">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Please select a size to proceed with WhatsApp ordering</span>
                  </p>
                )}
              </div>
            )}

            {/* Color Selector */}
            {hasColors && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs uppercase tracking-widest font-semibold text-stone-900">
                    Select Color <span className="text-rose-500">*</span>
                  </label>
                  {selectedColor && (
                    <span className="text-xs text-[#8B5A2B] font-medium">
                      Selected: {selectedColor}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((color) => {
                    const isSelected = selectedColor === color;
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all flex items-center gap-1.5 ${
                          isSelected
                            ? "bg-stone-900 text-white border-stone-900 shadow-sm"
                            : "bg-white text-stone-700 border-stone-200 hover:border-stone-400"
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 text-[#C5A059]" />}
                        <span>{color}</span>
                      </button>
                    );
                  })}
                </div>

                {hasAttemptedOrder && !selectedColor && (
                  <p className="text-xs text-rose-600 flex items-center gap-1 mt-1 animate-in fade-in">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Please pick a color option</span>
                  </p>
                )}
              </div>
            )}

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
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-600 hover:bg-stone-100 disabled:opacity-30 disabled:pointer-events-none transition"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-mono text-sm font-semibold text-stone-900">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-600 hover:bg-stone-100 transition"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-stone-400">pieces</span>
              </div>
            </div>

            {/* Primary Order Action Button */}
            <div className="pt-2 space-y-2">
              {product.in_stock ? (
                <button
                  type="button"
                  onClick={handleWhatsAppOrder}
                  className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold text-sm tracking-wide shadow-lg shadow-[#25D366]/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Order on WhatsApp</span>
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

              <p className="text-[11px] text-center text-stone-400">
                Tapping opens WhatsApp with your pre-filled order message ready to send.
              </p>
            </div>
          </div>

          {/* Boutique Service Perks */}
          <div className="bg-white border border-stone-200/70 rounded-2xl p-5 space-y-3 mt-6">
            <div className="flex items-center gap-3 text-xs text-stone-700">
              <ShieldCheck className="w-4 h-4 text-[#8B5A2B] shrink-0" />
              <span>100% Genuine Handcrafted Fabric Guarantee</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-stone-700">
              <Scissors className="w-4 h-4 text-[#8B5A2B] shrink-0" />
              <span>Custom blouse stitching &amp; sizing available on request</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-stone-700">
              <Truck className="w-4 h-4 text-[#8B5A2B] shrink-0" />
              <span>Insured express shipping across India</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Carousel */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 pt-12 border-t border-stone-200">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#8B5A2B] font-bold block mb-1">
                More Creations
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-stone-900">
                You May Also Like
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs uppercase tracking-widest font-semibold text-stone-700 hover:text-[#8B5A2B] transition"
            >
              View Full Collection →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.slice(0, 4).map((rel) => {
              const relImage =
                rel.images && rel.images.length > 0
                  ? rel.images[0].url
                  : "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800";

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
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-serif text-base text-stone-900 group-hover:text-[#8B5A2B] transition truncate">
                      {rel.name}
                    </h4>
                    <p className="font-serif font-semibold text-stone-900 mt-1">
                      ₹{rel.price.toLocaleString("en-IN")}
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

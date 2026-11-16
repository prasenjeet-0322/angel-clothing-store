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
  QrCode,
} from "lucide-react";
import { Product, SiteSettings } from "@/types/database";
import { useToast } from "@/components/ui/toast";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { CheckoutModal } from "@/components/product/CheckoutModal";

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
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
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

  // Pricing calculation logic:
  // 1 dress = ₹1,100
  // 2 dresses = automatically switches to ₹1,799 and unlocks "Buy 2 Get 1 FREE" (3 dresses for ₹1,799!)
  // 3 dresses = ₹1,799 (Buy 2 Get 1 Free applied)
  // Scaling for > 3 dresses
  const calculatePricing = (qty: number) => {
    if (qty <= 1) {
      return {
        total: 1100,
        hasComboOffer: false,
        freeItems: 0,
        totalItemsReceived: 1,
        savings: 0,
      };
    }
    if (qty === 2 || qty === 3) {
      return {
        total: 1799,
        hasComboOffer: true,
        freeItems: 1,
        totalItemsReceived: 3,
        savings: 1501, // (3 * 1100) - 1799
      };
    }
    const bundles = Math.floor(qty / 3);
    const remainder = qty % 3;
    let total = bundles * 1799;
    let freeItems = bundles;
    if (remainder === 1) {
      total += 1100;
    } else if (remainder === 2) {
      total += 1799;
      freeItems += 1;
    }
    const totalItemsReceived = qty + (remainder === 2 ? 1 : 0);
    const standardPrice = totalItemsReceived * 1100;
    return {
      total,
      hasComboOffer: true,
      freeItems,
      totalItemsReceived,
      savings: Math.max(0, standardPrice - total),
    };
  };

  const pricing = calculatePricing(quantity);
  const totalPriceFormatted = pricing.total.toLocaleString("en-IN");
  const caption =
    product.description || "Good quality / pure cotton / all sizes available";

  // WhatsApp Order Handler
  const handleWhatsAppOrder = () => {
    const pageUrl =
      productPageUrl ||
      `https://angel-clothing-store.vercel.app/product/${product.slug}`;

    let offerDetails = "";
    if (pricing.hasComboOffer) {
      offerDetails = ` (Special Offer: Buy 2 @ ₹1,799 & Get 1 Free! Total ${pricing.totalItemsReceived} dresses)`;
    }

    const message = `Hello Angel clothing store, I want to order:\nProduct: ${product.name}\nQuantity: ${quantity}${offerDetails}\nTotal Price: ₹${totalPriceFormatted}\nPayment: Prepaid (COD Not Available)\nStore: Baraf Khana, Sadar Bazar, Gurugram\nLink: ${pageUrl}\n\nPlease share available colors & sizes for my order!`;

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
          title: `${product.name} | ₹${pricing.total.toLocaleString("en-IN")}`,
          text: `${caption} - Buy 2 at ₹1,799 & Get 1 Free at ${settings.store_name}`,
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

              {/* Price Display with Automatic Offer Switch */}
              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="font-serif text-4xl font-semibold text-[#8B5A2B]">
                  ₹{totalPriceFormatted}
                </span>
                {pricing.hasComboOffer && (
                  <>
                    <span className="text-sm text-stone-400 line-through font-mono">
                      ₹{(pricing.totalItemsReceived * 1100).toLocaleString("en-IN")}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold tracking-wide">
                      🎉 Buy 2 @ ₹1,799 + 1 FREE Applied!
                    </span>
                  </>
                )}
                {!pricing.hasComboOffer && (
                  <span className="text-xs text-stone-400 font-mono">
                    (₹1,100 per piece)
                  </span>
                )}
              </div>
            </div>

            {/* HIGHLIGHT NOTE: Buy 2 at ₹1,799 & Get 1 FREE */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-400/90 rounded-2xl p-4 shadow-sm relative overflow-hidden">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4 text-amber-600 fill-amber-500" />
                <span>Special Highlight Offer</span>
              </div>
              <div className="font-serif text-lg sm:text-xl font-bold text-stone-900 leading-snug">
                Buy 2 at ₹1,799 &amp; Get 1 FREE!
              </div>
              <p className="text-xs text-stone-700 mt-1.5 leading-relaxed">
                ✨ <strong>1 Dress is ₹1,100</strong>. When you add <strong>2 dresses</strong>, the price <strong>automatically switches to ₹1,799</strong> and you get your <strong>3rd dress completely FREE</strong> (3 dresses for ₹1,799)!
              </p>
            </div>

            {/* Quick Bundle Selection */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-semibold text-stone-900">
                Choose Your Deal
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity(1)}
                  className={`p-3.5 rounded-xl border-2 text-left transition flex flex-col justify-between ${
                    quantity === 1
                      ? "border-[#8B5A2B] bg-[#FAF9F6] ring-2 ring-[#8B5A2B]/20"
                      : "border-stone-200 hover:border-stone-300 bg-white"
                  }`}
                >
                  <span className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider">
                    Single Piece
                  </span>
                  <span className="font-serif text-xl font-bold text-stone-900 mt-1">
                    ₹1,100
                  </span>
                  <span className="text-[10px] text-stone-500 mt-0.5">1 Dress</span>
                </button>

                <button
                  type="button"
                  onClick={() => setQuantity(2)}
                  className={`p-3.5 rounded-xl border-2 text-left transition flex flex-col justify-between relative overflow-hidden ${
                    quantity >= 2
                      ? "border-amber-500 bg-amber-50/80 ring-2 ring-amber-500/20"
                      : "border-amber-300/80 hover:border-amber-400 bg-amber-50/20"
                  }`}
                >
                  <span className="absolute top-1.5 right-2 bg-amber-500 text-white text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full">
                    Best Value
                  </span>
                  <span className="text-[11px] font-semibold text-amber-900 uppercase tracking-wider">
                    Buy 2 + 1 FREE
                  </span>
                  <span className="font-serif text-xl font-bold text-amber-950 mt-1">
                    ₹1,799
                  </span>
                  <span className="text-[10px] text-emerald-700 font-bold mt-0.5">
                    3 Dresses Total (Save ₹1,501!)
                  </span>
                </button>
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
              <div className="flex items-center justify-between">
                <label className="text-xs uppercase tracking-widest font-semibold text-stone-900">
                  Quantity
                </label>
                {quantity === 1 ? (
                  <button
                    type="button"
                    onClick={() => setQuantity(2)}
                    className="text-xs text-amber-700 hover:text-amber-900 font-semibold underline flex items-center gap-1"
                  >
                    <span>Add 1 more to switch to ₹1,799 (+ 1 FREE dress)!</span>
                  </button>
                ) : (
                  <span className="text-xs font-semibold text-emerald-700">
                    ✓ Offer applied: {pricing.totalItemsReceived} dresses total ({pricing.freeItems} Free!)
                  </span>
                )}
              </div>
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
                <span className="text-xs text-stone-500">
                  {quantity >= 2 ? (
                    <span className="text-emerald-700 font-semibold">
                      = {pricing.totalItemsReceived} dresses received ({pricing.freeItems} Free!)
                    </span>
                  ) : (
                    "piece (1 dress)"
                  )}
                </span>
              </div>
            </div>

            {/* Primary Order Action Button */}
            <div className="pt-2 space-y-2.5">
              {product.in_stock ? (
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setIsCheckoutOpen(true)}
                    className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-gradient-to-r from-[#8B5A2B] to-[#6d4621] hover:from-[#784d24] hover:to-[#573719] text-white font-semibold text-base tracking-wide shadow-lg shadow-[#8B5A2B]/20 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  >
                    <QrCode className="w-5 h-5 text-amber-200" />
                    <span>Buy Now &amp; Pay via QR (₹{totalPriceFormatted})</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppOrder}
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold text-sm tracking-wide shadow-md shadow-[#25D366]/20 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>Order on WhatsApp (₹{totalPriceFormatted})</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled
                  className="w-full py-4 px-6 rounded-2xl bg-stone-200 text-stone-400 font-semibold text-sm cursor-not-allowed text-center"
                >
                  Sold Out — Currently Unavailable
                </button>
              )}

              <p className="text-[11px] text-center text-stone-500 font-medium">
                ⚠️ <strong>COD Not Available</strong> • Prepaid orders only (Scan QR &amp; upload receipt or confirm on WhatsApp).
              </p>
            </div>
          </div>

          {/* Boutique Service Perks */}
          <div className="bg-white border border-stone-200/70 rounded-2xl p-5 space-y-3 mt-6 shadow-xs">
            <div className="flex items-center gap-2.5 text-xs text-amber-900 bg-amber-50/90 p-2.5 rounded-xl border border-amber-300/80 font-medium">
              <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
              <span><strong>COD Not Available:</strong> Orders are prepaid via UPI / Bank transfer confirmed on WhatsApp.</span>
            </div>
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
              <span>Pan-India Express Delivery (Prepaid Courier)</span>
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
              View All →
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
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-serif text-base text-stone-900 group-hover:text-[#8B5A2B] transition truncate">
                      {rel.name}
                    </h4>
                    <div className="mt-1">
                      <span className="font-serif font-semibold text-[#8B5A2B]">
                        ₹1,100
                      </span>
                      <span className="text-[10px] text-amber-700 font-medium block">
                        Buy 2 @ ₹1,799 + 1 Free
                      </span>
                    </div>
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

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        product={product}
        quantity={quantity}
        totalAmount={pricing.total}
        dealApplied={
          pricing.hasComboOffer
            ? `Buy 2 @ ₹1,799 + 1 FREE (${pricing.totalItemsReceived} dresses total)`
            : undefined
        }
        settings={settings}
      />
    </div>
  );
}

import React, { Suspense } from "react";
import { getProducts, getSiteSettings } from "@/lib/data";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { ShopCatalog } from "./ShopCatalog";

export const metadata = {
  title: "Shop Full Collection | Angel clothing store",
  description:
    "Explore our complete catalog of luxury handwoven sarees, pure cotton suits, and designer ethnic wear. Direct order on WhatsApp.",
};

export default async function ShopPage() {
  const [settings, products] = await Promise.all([
    getSiteSettings(),
    getProducts({ activeOnly: true }),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C1917]">
      <Navbar
        whatsappNumber={settings.whatsapp_number}
        storeName={settings.store_name}
        instagramUrl={settings.instagram_url}
      />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#8B5A2B] font-bold block mb-2">
            Angel Catalog
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-stone-900">
            Curated Collection
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-2 font-light">
            Tap any product to select your size and place an order directly with our boutique on WhatsApp.
          </p>
        </div>

        {/* Special Offer Highlight Banner */}
        <div className="mb-10 max-w-xl mx-auto bg-amber-50/90 border border-amber-300 rounded-2xl p-4 text-center shadow-xs">
          <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] uppercase font-bold tracking-wider inline-block mb-1.5">
            Boutique Offer
          </span>
          <p className="text-base font-serif font-bold text-stone-950">
            1 Dress @ ₹1,100 • Buy 2 at ₹1,799 &amp; Get 1 FREE!
          </p>
          <p className="text-xs text-stone-600 mt-1">
            Add 2 dresses on the product page and price automatically switches to <strong>₹1,799</strong> with your 3rd dress free!
          </p>
        </div>

        {/* Interactive Catalog with Search, Sort & Filters */}
        <Suspense fallback={<ShopSkeleton />}>
          <ShopCatalog
            initialProducts={products}
            whatsappNumber={settings.whatsapp_number}
            storeName={settings.store_name}
          />
        </Suspense>
      </main>

      <Footer settings={settings} />

      <FloatingWhatsApp
        whatsappNumber={settings.whatsapp_number}
        storeName={settings.store_name}
      />
    </div>
  );
}

function ShopSkeleton() {
  return (
    <div className="space-y-8">
      <div className="h-14 bg-stone-100 rounded-2xl animate-pulse" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="aspect-[3/4] bg-stone-200/60 rounded-2xl skeleton-shimmer" />
            <div className="h-4 bg-stone-200/60 rounded-md w-3/4 skeleton-shimmer" />
            <div className="h-4 bg-stone-200/60 rounded-md w-1/3 skeleton-shimmer" />
          </div>
        ))}
      </div>
    </div>
  );
}

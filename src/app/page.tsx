import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Scissors,
  CheckCircle2,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { getProducts, getSiteSettings } from "@/lib/data";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { ProductCard } from "@/components/product/ProductCard";
import { HeroSection } from "@/components/home/HeroSection";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function HomePage() {
  const [settings, featuredProducts] = await Promise.all([
    getSiteSettings(),
    getProducts({ featuredOnly: true }),
  ]);

  // If few featured products, backfill with recent items
  let displayProducts = featuredProducts;
  if (displayProducts.length < 4) {
    const allProducts = await getProducts();
    displayProducts = allProducts.slice(0, 8);
  }

  const whatsappGeneralUrl = `https://wa.me/918005569950?text=${encodeURIComponent("hey what's the pric eof this webiste ?")}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C1917]">
      {/* Customer Navbar */}
      <Navbar
        whatsappNumber={settings.whatsapp_number}
        storeName={settings.store_name}
        instagramUrl={settings.instagram_url}
      />

      {/* Hero Section with 6-7 image continuous autoscroll carousel in loop */}
      <HeroSection
        heading={settings.hero_heading || "Exclusive Designer Collections"}
        subheading={
          settings.hero_subheading ||
          "1 Dress @ ₹1,100 | Special Offer: Buy 2 at ₹1,799 & Get 1 Free! Good quality fabric / all sizes available. Discuss details and order directly on WhatsApp."
        }
        whatsappNumber={settings.whatsapp_number}
        storeName={settings.store_name}
        images={[
          "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.27.jpeg",
          "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.28%20(1).jpeg",
          "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.31.jpeg",
          "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.34.jpeg",
          "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.36%20(1).jpeg",
          "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.37.jpeg",
          "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.42.jpeg",
          "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.17.06.jpeg",
          "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.17.08%20(2).jpeg",
          "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.41%20(2).jpeg",
        ]}
      />

      {/* Trust & Craftsmanship Pillars */}
      <section className="border-b border-stone-200 bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-2 p-2">
              <Sparkles className="w-5 h-5 text-[#8B5A2B]" />
              <h4 className="text-xs uppercase tracking-widest font-semibold text-stone-900">
                Pure Handcraft
              </h4>
              <p className="text-[11px] text-stone-500">Authentic handpicked fabrics &amp; zari</p>
            </div>

            <div className="flex flex-col items-center gap-2 p-2">
              <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
              <h4 className="text-xs uppercase tracking-widest font-semibold text-stone-900">
                Direct WhatsApp Orders
              </h4>
              <p className="text-[11px] text-stone-500">Personalized assistance &amp; custom sizes</p>
            </div>

            <div className="flex flex-col items-center gap-2 p-2">
              <Truck className="w-5 h-5 text-[#8B5A2B]" />
              <h4 className="text-xs uppercase tracking-widest font-semibold text-stone-900">
                Pan-India Delivery
              </h4>
              <p className="text-[11px] text-stone-500">Fast prepaid courier (COD Not Available)</p>
            </div>

            <div className="flex flex-col items-center gap-2 p-2">
              <Scissors className="w-5 h-5 text-[#8B5A2B]" />
              <h4 className="text-xs uppercase tracking-widest font-semibold text-stone-900">
                Custom Fitting
              </h4>
              <p className="text-[11px] text-stone-500">Tailored to your exact measurements</p>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Collection Showcase */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#8B5A2B] font-bold block mb-2">
              Curated Showcase
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900">
              Featured Creations
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-stone-800 hover:text-[#8B5A2B] transition group"
          >
            <span>View All ({displayProducts.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Product Cards Grid (2-columns on mobile, 4 on desktop, compact cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {displayProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              whatsappNumber={settings.whatsapp_number}
              storeName={settings.store_name}
            />
          ))}
        </div>
      </section>

      {/* Editorial Lookbook / Brand Story Feature */}
      <section className="py-16 bg-[#F5EDE6]/60 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.28%20(1).jpeg"
                alt="Pure Cotton Collection Editorial"
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-6 lg:pl-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#8B5A2B] font-bold">
                Artisanal Philosophy
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-stone-900 leading-tight">
                Every Thread Tells a Story of Royalty
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-light">
                At Angel clothing store, we believe that true elegance lies in details that cannot be rushed. From master weavers working on antique wooden handlooms to intricate hand-embroidery done stitch by stitch, our garments celebrate the rich textile heritage of India.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-[#8B5A2B]" />
                  <span>Authentic pure mulberry silks &amp; artisan fabrics</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-[#8B5A2B]" />
                  <span>Personal consultation via WhatsApp before every dispatch</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-[#8B5A2B]" />
                  <span>Bespoke sizing, color customizations, and styling help</span>
                </div>
              </div>
              <div className="pt-4">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-stone-900 hover:bg-stone-800 text-white text-xs uppercase tracking-widest font-semibold rounded-full shadow-md transition"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Browse All Styles</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Customer Footer */}
      <Footer settings={settings} />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp
        whatsappNumber={settings.whatsapp_number}
        storeName={settings.store_name}
      />
    </div>
  );
}

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  ShoppingBag,
  MessageCircle,
  Truck,
  ShieldCheck,
  Scissors,
  CheckCircle2,
} from "lucide-react";
import { getProducts, getSiteSettings } from "@/lib/data";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { ProductCard } from "@/components/product/ProductCard";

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

  const whatsappGeneralUrl = `https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(
    `Hi ${settings.store_name}, I am visiting your store and would like assistance with an order.`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C1917]">
      {/* Customer Navbar */}
      <Navbar
        whatsappNumber={settings.whatsapp_number}
        storeName={settings.store_name}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-stone-900 text-white min-h-[82vh] flex items-center justify-center">
        {/* Background Image with Dark Vignette Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src={
              settings.hero_image_url ||
              "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1600&auto=format&fit=crop"
            }
            alt={settings.store_name}
            fill
            priority
            className="object-cover opacity-45 scale-105 transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-stone-950/70" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-stone-200 text-xs uppercase tracking-[0.25em] font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Artisanal Couture &amp; Handcraft</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-white leading-[1.1] max-w-4xl mx-auto drop-shadow-sm">
            {settings.hero_heading || "Timeless Elegance, Handcrafted For You"}
          </h1>

          <p className="mt-6 text-sm sm:text-base md:text-lg text-stone-300 max-w-2xl mx-auto leading-relaxed font-light">
            {settings.hero_subheading ||
              "Discover our curated collection of luxury ethnic wear, handcrafted sarees, and bridal couture designed with modern sophistication."}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#8B5A2B] hover:bg-[#724822] text-white text-xs uppercase tracking-widest font-semibold rounded-full shadow-lg transition-all hover:scale-105"
            >
              <span>Explore Full Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs uppercase tracking-widest font-semibold rounded-full border border-white/30 transition-all hover:scale-105"
            >
              <MessageCircle className="w-4 h-4 fill-current text-[#25D366]" />
              <span>Order via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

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
              <MessageCircle className="w-5 h-5 text-[#128C7E]" />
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
              <p className="text-[11px] text-stone-500">Safe, insured express courier service</p>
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

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=1000&auto=format&fit=crop"
                alt="Editorial Bridal Couture"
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
                At Sanvi Clothing Store, we believe that true elegance lies in details that cannot be rushed. From master weavers working on antique wooden handlooms to intricate hand-embroidery done stitch by stitch, our garments celebrate the rich textile heritage of India.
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

      {/* About Section */}
      <section id="about" className="py-20 max-w-4xl mx-auto px-4 text-center">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#8B5A2B] font-bold block mb-2">
          About Sanvi
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 mb-6">
          Handcrafted For Celebrations That Matter
        </h2>
        <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-light">
          {settings.about_text ||
            "Sanvi Clothing Store brings you an exclusive curation of artisanal fashion, blending heritage handloom weaves with contemporary silhouettes for memorable celebrations."}
        </p>
        <div className="mt-8">
          <a
            href={whatsappGeneralUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#128C7E] hover:text-[#075E54] border-b border-[#128C7E] pb-1 transition"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Connect with our stylist on WhatsApp</span>
          </a>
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

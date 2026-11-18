import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getProducts, getSiteSettings } from "@/lib/data";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { ProductDetailView } from "./ProductDetailView";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  if (process.env.NEXT_PUBLIC_SITE_ACTIVE !== "true") {
    return {
      title: "Website Temporarily Unavailable",
      description: "This website is temporarily not available.",
    };
  }

  const { slug } = await params;
  const product = await getProductBySlug(slug);
  const settings = await getSiteSettings();

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  const primaryImage =
    product.images && product.images.length > 0
      ? product.images[0].url
      : settings.hero_image_url;

  const title = `${product.name} | ${settings.store_name}`;
  const description =
    product.description ||
    `Order ${product.name} at ₹${product.price.toLocaleString("en-IN")} on WhatsApp from ${settings.store_name}. Pure luxury handcraft.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: primaryImage,
          width: 1200,
          height: 1600,
          alt: product.name,
        },
      ],
      type: "website",
      siteName: settings.store_name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [primaryImage],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const [product, settings, allProducts] = await Promise.all([
    getProductBySlug(slug),
    getSiteSettings(),
    getProducts(),
  ]);

  if (!product) {
    notFound();
  }

  const relatedProducts = allProducts.filter((p) => p.id !== product.id);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C1917]">
      <Navbar
        whatsappNumber={settings.whatsapp_number}
        storeName={settings.store_name}
        instagramUrl={settings.instagram_url}
      />

      <main className="flex-1">
        <ProductDetailView
          product={product}
          settings={settings}
          relatedProducts={relatedProducts}
        />
      </main>

      <Footer settings={settings} />

      <FloatingWhatsApp
        whatsappNumber={settings.whatsapp_number}
        storeName={settings.store_name}
      />
    </div>
  );
}

import React from "react";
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
  whatsappNumber = "917240302469",
  storeName = "Demo Fashion Store",
}: ProductCardProps) {
  const primaryImage =
    product.images && product.images.length > 0
      ? product.images[0].url
      : "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.27.jpeg";

  const secondaryImage =
    product.images && product.images.length > 1 ? product.images[1].url : null;

  const hasDiscount =
    product.compare_at_price && product.compare_at_price > product.price;

  const discountPercent = hasDiscount
    ? Math.round(
        ((product.compare_at_price! - product.price) / product.compare_at_price!) *
          100
      )
    : 0;

  return (
    <div className="group flex flex-col bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-stone-200/70 hover:border-stone-300 transition-all duration-300 hover:shadow-md hover:shadow-stone-200/40">
      {/* Product Image Container */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[3/4] overflow-hidden bg-stone-100 block"
      >
        <Image
          src={primaryImage}
          alt={product.name}
          fill
          unoptimized={primaryImage.startsWith("data:")}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 blur-lg ${
            secondaryImage ? "group-hover:opacity-0 transition-opacity duration-500" : ""
          }`}
        />

        {/* Secondary image on hover if available */}
        {secondaryImage && (
          <Image
            src={secondaryImage}
            alt={`${product.name} alternate view`}
            fill
            unoptimized={secondaryImage.startsWith("data:")}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105 blur-lg"
          />
        )}

        {/* Badges Overlay */}
        <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 flex flex-col gap-1 z-10">
          {!product.in_stock && (
            <span className="px-2 py-0.5 rounded-full bg-stone-900/90 text-white text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase backdrop-blur-sm shadow-xs">
              Sold Out
            </span>
          )}
          {hasDiscount && product.in_stock && (
            <span className="px-2 py-0.5 rounded-full bg-[#8B5A2B] text-white text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase shadow-xs">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Multiple photos indicator */}
        {product.images && product.images.length > 1 && (
          <div className="absolute bottom-2 right-2 z-10 px-1.5 py-0.5 rounded-md bg-stone-900/70 backdrop-blur-sm text-white text-[9px] font-mono leading-none">
            +{product.images.length - 1} photos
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
            <div className="font-serif text-sm sm:text-base font-semibold text-stone-900">
              ₹{product.price.toLocaleString("en-IN")}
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

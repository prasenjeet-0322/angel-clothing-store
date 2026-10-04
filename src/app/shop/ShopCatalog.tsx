"use client";

import React, { useState, useMemo } from "react";
import { Search, ArrowUpDown, Sparkles, Filter, X } from "lucide-react";
import { Product } from "@/types/database";
import { ProductCard } from "@/components/product/ProductCard";

interface ShopCatalogProps {
  initialProducts: Product[];
  whatsappNumber: string;
  storeName: string;
}

export function ShopCatalog({
  initialProducts,
  whatsappNumber,
  storeName,
}: ShopCatalogProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "price_asc" | "price_desc">("newest");
  const [availability, setAvailability] = useState<"all" | "in_stock">("all");

  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q) ||
          (p.description && p.description.toLowerCase().includes(q))
      );
    }

    // Availability filter
    if (availability === "in_stock") {
      result = result.filter((p) => p.in_stock);
    }

    // Sort
    if (sortBy === "price_asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_desc") {
      result.sort((a, b) => b.price - a.price);
    } else {
      result.sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    }

    return result;
  }, [initialProducts, searchQuery, sortBy, availability]);

  const clearFilters = () => {
    setSearchQuery("");
    setSortBy("newest");
    setAvailability("all");
  };

  return (
    <div className="space-y-8">
      {/* Search and Filters Bar */}
      <div className="bg-white border border-stone-200/80 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, fabric, or style..."
            className="w-full pl-10 pr-9 py-2.5 bg-stone-50/80 border border-stone-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Controls: Availability & Sort */}
        <div className="flex items-center gap-3">
          {/* Availability Toggle */}
          <div className="flex bg-stone-100 p-1 rounded-xl shrink-0">
            <button
              type="button"
              onClick={() => setAvailability("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                availability === "all"
                  ? "bg-white text-stone-900 shadow-xs"
                  : "text-stone-500 hover:text-stone-800"
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setAvailability("in_stock")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                availability === "in_stock"
                  ? "bg-white text-stone-900 shadow-xs"
                  : "text-stone-500 hover:text-stone-800"
              }`}
            >
              In Stock Only
            </button>
          </div>

          {/* Sort Dropdown */}
          <div className="relative shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2.5 bg-stone-50/80 border border-stone-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition cursor-pointer appearance-none pr-8 text-stone-700"
            >
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 text-stone-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-stone-500 px-1">
        <span>
          Showing <strong className="text-stone-900 font-semibold">{filteredProducts.length}</strong> items
        </span>
        {(searchQuery || availability !== "all" || sortBy !== "newest") && (
          <button
            onClick={clearFilters}
            className="text-[#8B5A2B] hover:underline font-medium"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="p-16 text-center bg-white rounded-2xl border border-stone-200/80 space-y-3">
          <Sparkles className="w-10 h-10 text-stone-300 mx-auto" />
          <h3 className="font-serif text-xl text-stone-800">No matching creations found</h3>
          <p className="text-xs text-stone-400 max-w-sm mx-auto">
            We couldn&apos;t find any products matching your search. Try checking your spelling or clear your filters.
          </p>
          <button
            onClick={clearFilters}
            className="mt-2 px-5 py-2 rounded-xl bg-stone-900 text-white text-xs font-medium hover:bg-stone-800 transition"
          >
            Clear Search &amp; Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              whatsappNumber={whatsappNumber}
              storeName={storeName}
            />
          ))}
        </div>
      )}
    </div>
  );
}

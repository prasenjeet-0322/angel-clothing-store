"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Upload,
  X,
  ArrowLeft,
  ArrowRight,
  Star,
  Loader2,
  Check,
} from "lucide-react";
import { Product, ProductImageItem, ProductFormData } from "@/types/database";
import { uploadProductImage } from "@/lib/storage";
import { useToast } from "@/components/ui/toast";

interface ProductFormProps {
  initialData?: Product | null;
  isEdit?: boolean;
}

const DEFAULT_CAPTION = "Good quality / pure cotton / all sizes available";
const DEFAULT_PRICE = "1100";

export function ProductForm({ initialData, isEdit = false }: ProductFormProps) {
  const router = useRouter();
  const { success: toastSuccess, error: toastError } = useToast();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Minimal Form State
  const [images, setImages] = useState<ProductImageItem[]>(initialData?.images || []);
  const [price, setPrice] = useState<string>(
    initialData?.price ? String(initialData.price) : DEFAULT_PRICE
  );
  const [caption, setCaption] = useState<string>(
    initialData?.description || DEFAULT_CAPTION
  );
  const [title, setTitle] = useState<string>(initialData?.name || "");
  const [inStock, setInStock] = useState(initialData ? initialData.in_stock : true);

  // Image Upload handler
  const handleImageFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsUploadingImage(true);

    try {
      const uploadedItems: ProductImageItem[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const uploadedUrl = await uploadProductImage(file);
        uploadedItems.push({
          url: uploadedUrl,
          order: images.length + i,
          alt: "Pure cotton clothing photo",
        });
      }

      setImages((prev) => [...prev, ...uploadedItems]);
      toastSuccess(`Added ${uploadedItems.length} photo(s)`);
    } catch (err: any) {
      toastError(err.message || "Failed to upload image");
    } finally {
      setIsUploadingImage(false);
    }
  };

  // Reorder Images
  const moveImage = (index: number, direction: "left" | "right") => {
    const targetIndex = direction === "left" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= images.length) return;

    const newImages = [...images];
    const temp = newImages[index];
    newImages[index] = newImages[targetIndex];
    newImages[targetIndex] = temp;

    const reordered = newImages.map((img, idx) => ({ ...img, order: idx }));
    setImages(reordered);
  };

  const removeImage = (index: number) => {
    const filtered = images.filter((_, idx) => idx !== index);
    const reordered = filtered.map((img, idx) => ({ ...img, order: idx }));
    setImages(reordered);
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (images.length === 0) {
      toastError("Please upload at least one photo.");
      return;
    }

    if (!price || isNaN(Number(price))) {
      toastError("Please enter a valid price.");
      return;
    }

    setIsSubmitting(true);

    try {
      const fallbackTitle = title.trim() || `Pure Cotton Collection #${Date.now().toString().slice(-4)}`;
      const generatedSlug = fallbackTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "") + `-${Date.now().toString().slice(-4)}`;

      const payload: ProductFormData = {
        name: fallbackTitle,
        slug: initialData?.slug || generatedSlug,
        price: Number(price),
        compare_at_price: null,
        description: caption.trim() || DEFAULT_CAPTION,
        category_id: null,
        sizes: ["All sizes available"],
        colors: ["Colors discussed on WhatsApp"],
        in_stock: inStock,
        is_featured: true,
        is_active: true,
        images,
      };

      const url = isEdit
        ? `/api/admin/products/${initialData?.id}`
        : "/api/admin/products";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        let errorMsg = `Server error (${res.status})`;
        try {
          const errorData = await res.json();
          errorMsg = errorData.error || errorMsg;
        } catch {
          // Fallback if response is empty or HTML error
        }
        throw new Error(errorMsg);
      }

      toastSuccess(isEdit ? "Product updated!" : "Product uploaded successfully!");
      router.push("/admin");
      router.refresh();
    } catch (err: any) {
      toastError(err.message || "An error occurred while saving");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-6 pb-16">
      {/* Top action header */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-stone-200">
        <div>
          <button
            type="button"
            onClick={() => router.push("/admin")}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-stone-900 transition mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Products</span>
          </button>
          <h2 className="text-2xl font-serif text-stone-900">
            {isEdit ? "Edit Product" : "Upload New Product"}
          </h2>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-2.5 text-sm font-medium text-white bg-[#8B5A2B] hover:bg-[#724822] rounded-xl transition shadow-sm disabled:opacity-50 flex items-center gap-2"
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{isSubmitting ? "Uploading..." : isEdit ? "Update" : "Upload & Publish"}</span>
        </button>
      </div>

      {/* 1. Photos Upload (Main Focus) */}
      <div className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-stone-900">
              1. Upload Photos <span className="text-rose-500">*</span>
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Select or drop cloth photos from your phone or computer.
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-stone-100 rounded-full text-stone-600">
            {images.length} photos
          </span>
        </div>

        {/* Dropzone */}
        <label className="border-2 border-dashed border-stone-300 hover:border-[#8B5A2B] rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer bg-stone-50/60 hover:bg-stone-50 transition group">
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => handleImageFiles(e.target.files)}
            className="hidden"
            disabled={isUploadingImage}
          />
          <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-stone-200 flex items-center justify-center mb-3 group-hover:scale-105 transition">
            {isUploadingImage ? (
              <Loader2 className="w-6 h-6 text-[#8B5A2B] animate-spin" />
            ) : (
              <Upload className="w-6 h-6 text-stone-500 group-hover:text-[#8B5A2B] transition" />
            )}
          </div>
          <p className="text-sm font-medium text-stone-800">
            {isUploadingImage ? "Compressing & uploading photos..." : "Tap or Drag & Drop Photos Here"}
          </p>
          <p className="text-xs text-stone-400 mt-1">
            Auto-compressed client-side for fast loading
          </p>
        </label>

        {/* Uploaded Images Grid with Reorder */}
        {images.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 pt-2">
            {images.map((img, idx) => (
              <div
                key={img.url + idx}
                className="relative group rounded-xl overflow-hidden border border-stone-200 bg-stone-100 aspect-[3/4] flex flex-col shadow-sm"
              >
                <Image
                  src={img.url}
                  alt={`Product photo ${idx + 1}`}
                  fill
                  unoptimized={img.url.startsWith("data:")}
                  className="object-cover"
                />

                {/* Primary Cover Badge */}
                {idx === 0 && (
                  <span className="absolute top-2 left-2 z-10 bg-[#8B5A2B] text-white text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md shadow flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" /> Cover
                  </span>
                )}

                {/* Remove button */}
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-stone-900/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-rose-600 transition"
                  title="Remove photo"
                >
                  <X className="w-3.5 h-3.5" />
                </button>

                {/* Reorder Buttons */}
                <div className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-stone-900/80 to-transparent flex items-center justify-between opacity-0 group-hover:opacity-100 transition z-10">
                  <button
                    type="button"
                    onClick={() => moveImage(idx, "left")}
                    disabled={idx === 0}
                    className="p-1 rounded bg-stone-800/80 text-white hover:bg-stone-700 disabled:opacity-30 disabled:pointer-events-none transition"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] text-stone-200 font-mono">#{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => moveImage(idx, "right")}
                    disabled={idx === images.length - 1}
                    className="p-1 rounded bg-stone-800/80 text-white hover:bg-stone-700 disabled:opacity-30 disabled:pointer-events-none transition"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 2. Price & Caption */}
      <div className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div>
            <h3 className="text-base font-semibold text-stone-900">
              2. Price &amp; Caption
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Default single dress ₹1,100 price (Offer: Buy 2 @ ₹1,799 + 1 FREE).
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-[#8B5A2B]/10 text-[#8B5A2B] rounded-full">
            ₹{price || "1100"} Base Price
          </span>
        </div>

        {/* Price Input */}
        <div>
          <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
            Price (₹) <span className="text-rose-500">*</span>
          </label>
          <div className="relative max-w-xs">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 font-semibold">
              ₹
            </span>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="1100"
              required
              className="w-full pl-8 pr-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-base font-semibold focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
            />
          </div>
          <p className="text-xs text-stone-400 mt-1">
            Standard single dress price is ₹1,100 (Buy 2 at ₹1,799 + 1 Free auto-applies).
          </p>
        </div>

        {/* Caption */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider">
              Caption <span className="text-rose-500">*</span>
            </label>
            <button
              type="button"
              onClick={() => setCaption(DEFAULT_CAPTION)}
              className="text-[11px] text-[#8B5A2B] hover:underline font-medium"
            >
              Reset to default
            </button>
          </div>
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            rows={2}
            placeholder="Good quality / pure cotton / all sizes available"
            required
            className="w-full px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition leading-relaxed"
          />
          <p className="text-xs text-stone-400 mt-1">
            &quot;Good quality / pure cotton / all sizes available&quot;
          </p>
        </div>

        {/* WhatsApp discussion note */}
        <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-2.5 text-xs text-emerald-900">
          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">WhatsApp-First Ordering: </span>
            <span>
              All size options, measurements, and color preferences are discussed directly with the customer on WhatsApp.
            </span>
          </div>
        </div>

        {/* Optional Title (Accordion / Collapsible or secondary) */}
        <div className="pt-2 border-t border-stone-100">
          <label className="block text-xs font-medium text-stone-600 mb-1">
            Item Name / Label <span className="text-stone-400 font-normal">(Optional - auto-named if blank)</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Pure Cotton Dress #01"
            className="w-full px-3.5 py-2 bg-stone-50/50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
          />
        </div>

        {/* In Stock Toggle */}
        <div className="flex items-center justify-between pt-3 border-t border-stone-100">
          <div>
            <label className="text-sm font-medium text-stone-900">Stock Availability</label>
            <p className="text-xs text-stone-500">
              {inStock ? "Available to order" : "Mark as Sold Out"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setInStock(!inStock)}
            className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 ${
              inStock ? "bg-emerald-600" : "bg-stone-300"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                inStock ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={() => router.push("/admin")}
          className="px-5 py-2.5 text-sm font-medium text-stone-600 bg-white border border-stone-200 rounded-xl hover:bg-stone-50 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-8 py-2.5 text-sm font-semibold text-white bg-[#8B5A2B] hover:bg-[#724822] rounded-xl transition shadow-md disabled:opacity-50 flex items-center gap-2"
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{isSubmitting ? "Uploading..." : isEdit ? "Update Product" : `Upload & Publish (₹${price || "99"})`}</span>
        </button>
      </div>
    </form>
  );
}

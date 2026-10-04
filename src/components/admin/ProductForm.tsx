"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Upload,
  X,
  ArrowLeft,
  ArrowRight,
  Plus,
  Check,
  Star,
  Loader2,
  FolderPlus,
} from "lucide-react";
import { Product, Category, ProductImageItem, ProductFormData } from "@/types/database";
import { uploadProductImage } from "@/lib/storage";
import { useToast } from "@/components/ui/toast";

interface ProductFormProps {
  initialData?: Product | null;
  isEdit?: boolean;
}

const COMMON_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Free Size", "Custom"];
const SUGGESTED_COLORS = [
  "Crimson Red",
  "Rani Pink",
  "Royal Emerald",
  "Deep Wine",
  "Champagne Gold",
  "Ivory",
  "Midnight Navy",
  "Mustard Yellow",
];

export function ProductForm({ initialData, isEdit = false }: ProductFormProps) {
  const router = useRouter();
  const { success: toastSuccess, error: toastError } = useToast();

  const [categories, setCategories] = useState<Category[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Form State
  const [name, setName] = useState(initialData?.name || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [slugEditedManually, setSlugEditedManually] = useState(isEdit);
  const [price, setPrice] = useState<string>(initialData?.price ? String(initialData.price) : "");
  const [compareAtPrice, setCompareAtPrice] = useState<string>(
    initialData?.compare_at_price ? String(initialData.compare_at_price) : ""
  );
  const [description, setDescription] = useState(initialData?.description || "");
  const [categoryId, setCategoryId] = useState(initialData?.category_id || "");
  const [sizes, setSizes] = useState<string[]>(initialData?.sizes || ["Free Size"]);
  const [customSizeInput, setCustomSizeInput] = useState("");
  const [colors, setColors] = useState<string[]>(initialData?.colors || []);
  const [colorInput, setColorInput] = useState("");
  const [inStock, setInStock] = useState(initialData ? initialData.in_stock : true);
  const [isFeatured, setIsFeatured] = useState(initialData ? initialData.is_featured : false);
  const [isActive, setIsActive] = useState(initialData ? initialData.is_active : true);
  const [images, setImages] = useState<ProductImageItem[]>(initialData?.images || []);

  // Quick category creation state
  const [showNewCatInput, setShowNewCatInput] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [isCreatingCat, setIsCreatingCat] = useState(false);

  // Load categories
  useEffect(() => {
    fetch("/api/admin/categories")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setCategories(data);
          if (!categoryId && data.length > 0 && !isEdit) {
            setCategoryId(data[0].id);
          }
        }
      })
      .catch((err) => console.error("Failed to fetch categories:", err));
  }, [categoryId, isEdit]);

  // Auto-generate slug when name changes (unless manually edited)
  const handleNameChange = (val: string) => {
    setName(val);
    if (!slugEditedManually) {
      const generated = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      setSlug(generated);
    }
  };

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
          alt: `${name || "Product"} image`,
        });
      }

      setImages((prev) => [...prev, ...uploadedItems]);
      toastSuccess(`Added ${uploadedItems.length} image(s)`);
    } catch (err: any) {
      console.error("Upload failed:", err);
      toastError(err.message || "Failed to upload image");
    } finally {
      setIsUploadingImage(false);
    }
  };

  // Reorder Images (Move left / right)
  const moveImage = (index: number, direction: "left" | "right") => {
    const targetIndex = direction === "left" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= images.length) return;

    const newImages = [...images];
    const temp = newImages[index];
    newImages[index] = newImages[targetIndex];
    newImages[targetIndex] = temp;

    // Recalculate order indices
    const reordered = newImages.map((img, idx) => ({ ...img, order: idx }));
    setImages(reordered);
  };

  const removeImage = (index: number) => {
    const filtered = images.filter((_, idx) => idx !== index);
    const reordered = filtered.map((img, idx) => ({ ...img, order: idx }));
    setImages(reordered);
  };

  // Size toggling
  const toggleSize = (s: string) => {
    if (sizes.includes(s)) {
      setSizes(sizes.filter((item) => item !== s));
    } else {
      setSizes([...sizes, s]);
    }
  };

  const addCustomSize = () => {
    const trimmed = customSizeInput.trim();
    if (trimmed && !sizes.includes(trimmed)) {
      setSizes([...sizes, trimmed]);
      setCustomSizeInput("");
    }
  };

  // Color management
  const addColor = (c: string) => {
    const trimmed = c.trim();
    if (trimmed && !colors.includes(trimmed)) {
      setColors([...colors, trimmed]);
      setColorInput("");
    }
  };

  const removeColor = (c: string) => {
    setColors(colors.filter((item) => item !== c));
  };

  // Quick Category Creation
  const handleQuickCreateCategory = async () => {
    if (!newCatName.trim()) return;
    setIsCreatingCat(true);
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newCatName.trim() }),
      });
      if (!res.ok) throw new Error("Failed to create category");
      const created = await res.json();
      setCategories((prev) => [...prev, created]);
      setCategoryId(created.id);
      setNewCatName("");
      setShowNewCatInput(false);
      toastSuccess(`Category "${created.name}" created`);
    } catch (err: any) {
      toastError(err.message || "Could not create category");
    } finally {
      setIsCreatingCat(false);
    }
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toastError("Product name is required.");
      return;
    }
    if (!price || isNaN(Number(price))) {
      toastError("Valid price is required.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload: ProductFormData = {
        name: name.trim(),
        slug: slug.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        price: Number(price),
        compare_at_price: compareAtPrice ? Number(compareAtPrice) : null,
        description: description.trim() || undefined,
        category_id: categoryId || null,
        sizes,
        colors,
        in_stock: inStock,
        is_featured: isFeatured,
        is_active: isActive,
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
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to save product");
      }

      toastSuccess(isEdit ? "Product updated successfully!" : "Product created successfully!");
      router.push("/admin");
      router.refresh();
    } catch (err: any) {
      console.error("Save error:", err);
      toastError(err.message || "An error occurred while saving product");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 pb-16">
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <button
            type="button"
            onClick={() => router.push("/admin")}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-stone-900 transition mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Products</span>
          </button>
          <h2 className="text-2xl font-serif text-stone-900">
            {isEdit ? `Edit: ${initialData?.name}` : "Create New Product"}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push("/admin")}
            className="px-4 py-2 text-sm font-medium text-stone-600 bg-white border border-stone-200 rounded-xl hover:bg-stone-50 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2 text-sm font-medium text-white bg-[#8B5A2B] hover:bg-[#724822] rounded-xl transition shadow-sm disabled:opacity-50 flex items-center gap-2"
          >
            {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{isSubmitting ? "Saving..." : isEdit ? "Update Product" : "Publish Product"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Main Info & Images */}
        <div className="lg:col-span-2 space-y-6">
          {/* General Information Card */}
          <div className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-semibold text-stone-900">General Information</h3>

            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                Product Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Kanjivaram Pure Silk Zari Saree"
                required
                className="w-full px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => {
                    setSlug(e.target.value);
                    setSlugEditedManually(true);
                  }}
                  placeholder="auto-generated-slug"
                  className="w-full px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm text-stone-600 focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                  Category
                </label>
                {!showNewCatInput ? (
                  <div className="flex gap-2">
                    <select
                      value={categoryId}
                      onChange={(e) => setCategoryId(e.target.value)}
                      className="flex-1 px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
                    >
                      <option value="">Uncategorized</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setShowNewCatInput(true)}
                      className="px-3 py-2 text-xs font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-xl transition flex items-center gap-1 shrink-0"
                      title="Add new category"
                    >
                      <FolderPlus className="w-3.5 h-3.5" />
                      <span>New</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      placeholder="Category name"
                      className="flex-1 px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleQuickCreateCategory}
                      disabled={isCreatingCat}
                      className="px-3 py-2 text-xs font-medium bg-[#8B5A2B] text-white rounded-xl hover:bg-[#724822] transition"
                    >
                      {isCreatingCat ? "..." : "Add"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowNewCatInput(false)}
                      className="px-2 text-xs text-stone-400 hover:text-stone-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                Description & Craftsmanship Details
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Describe fabric, weave technique, border, embroidery, blouse piece inclusions, and styling notes..."
                className="w-full px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
              />
            </div>
          </div>

          {/* Pricing Card */}
          <div className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-semibold text-stone-900">Pricing (₹ INR)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                  Sale Price (₹) <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-sm font-semibold">
                    ₹
                  </span>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="24500"
                    required
                    min="0"
                    step="0.01"
                    className="w-full pl-8 pr-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                  Compare-At Price (₹) <span className="text-stone-400 font-normal">(Optional strike-through)</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-sm font-semibold">
                    ₹
                  </span>
                  <input
                    type="number"
                    value={compareAtPrice}
                    onChange={(e) => setCompareAtPrice(e.target.value)}
                    placeholder="28900"
                    min="0"
                    step="0.01"
                    className="w-full pl-8 pr-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Product Images Card */}
          <div className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-stone-900">Product Images</h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Upload multiple photos. The first image will be used as the primary cover photo.
                </p>
              </div>
              <span className="text-xs font-medium text-stone-500">{images.length} images</span>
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
              <p className="text-sm font-medium text-stone-700">
                {isUploadingImage ? "Compressing & uploading images..." : "Click or drag & drop images here"}
              </p>
              <p className="text-xs text-stone-400 mt-1">
                Auto-compressed client-side for ultra-fast loading (WebP/JPEG, PNG)
              </p>
            </label>

            {/* Images List with Reorder */}
            {images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 pt-2">
                {images.map((img, idx) => (
                  <div
                    key={img.url + idx}
                    className="relative group rounded-xl overflow-hidden border border-stone-200 bg-stone-100 aspect-[3/4] flex flex-col"
                  >
                    <Image
                      src={img.url}
                      alt={img.alt || `Product image ${idx + 1}`}
                      fill
                      className="object-cover"
                    />

                    {/* Primary Badge */}
                    {idx === 0 && (
                      <span className="absolute top-2 left-2 z-10 bg-[#8B5A2B] text-white text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md shadow flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current" /> Cover
                      </span>
                    )}

                    {/* Delete button */}
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-stone-900/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-rose-600 transition"
                      title="Remove image"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>

                    {/* Reorder Buttons Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-stone-900/80 via-stone-900/40 to-transparent flex items-center justify-between opacity-0 group-hover:opacity-100 transition z-10">
                      <button
                        type="button"
                        onClick={() => moveImage(idx, "left")}
                        disabled={idx === 0}
                        className="p-1 rounded bg-stone-800/80 text-white hover:bg-stone-700 disabled:opacity-30 disabled:pointer-events-none transition"
                        title="Move left"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-[10px] text-stone-200 font-mono">#{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => moveImage(idx, "right")}
                        disabled={idx === images.length - 1}
                        className="p-1 rounded bg-stone-800/80 text-white hover:bg-stone-700 disabled:opacity-30 disabled:pointer-events-none transition"
                        title="Move right"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Col: Options, Sizes, Colors & Visibility */}
        <div className="space-y-6">
          {/* Status & Visibility Card */}
          <div className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-sm space-y-5">
            <h3 className="text-base font-semibold text-stone-900">Inventory & Visibility</h3>

            {/* In Stock Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-stone-900">Stock Availability</label>
                <p className="text-xs text-stone-500">
                  {inStock ? "Available to order" : "Shows 'Sold Out' badge"}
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

            {/* Active / Visibility Toggle */}
            <div className="flex items-center justify-between pt-3 border-t border-stone-100">
              <div>
                <label className="text-sm font-medium text-stone-900">Active Visibility</label>
                <p className="text-xs text-stone-500">
                  {isActive ? "Visible on storefront" : "Hidden from customers"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsActive(!isActive)}
                className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 ${
                  isActive ? "bg-[#8B5A2B]" : "bg-stone-300"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    isActive ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Featured Product Toggle */}
            <div className="flex items-center justify-between pt-3 border-t border-stone-100">
              <div>
                <label className="text-sm font-medium text-stone-900">Featured Showcase</label>
                <p className="text-xs text-stone-500">Highlight on Homepage</p>
              </div>
              <button
                type="button"
                onClick={() => setIsFeatured(!isFeatured)}
                className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 ${
                  isFeatured ? "bg-[#8B5A2B]" : "bg-stone-300"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    isFeatured ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Sizes Selector Card */}
          <div className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <div>
              <h3 className="text-base font-semibold text-stone-900">Available Sizes</h3>
              <p className="text-xs text-stone-500 mt-0.5">
                Customers will be required to pick a size before ordering on WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {COMMON_SIZES.map((sz) => {
                const selected = sizes.includes(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => toggleSize(sz)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                      selected
                        ? "bg-[#8B5A2B] text-white border-[#8B5A2B]"
                        : "bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-400"
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>

            {/* Custom size input */}
            <div className="flex gap-2 pt-2">
              <input
                type="text"
                value={customSizeInput}
                onChange={(e) => setCustomSizeInput(e.target.value)}
                placeholder="Custom size (e.g. 38, 40)"
                className="flex-1 px-3 py-2 bg-stone-50/50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-[#8B5A2B]"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomSize();
                  }
                }}
              />
              <button
                type="button"
                onClick={addCustomSize}
                className="px-3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-medium transition"
              >
                Add
              </button>
            </div>
          </div>

          {/* Colors Card */}
          <div className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <div>
              <h3 className="text-base font-semibold text-stone-900">Available Colors</h3>
              <p className="text-xs text-stone-500 mt-0.5">
                Multi-input color options for customer selection.
              </p>
            </div>

            {/* Selected Color Chips */}
            <div className="flex flex-wrap gap-1.5 min-h-[32px]">
              {colors.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-stone-100 border border-stone-200 text-stone-800 rounded-full text-xs font-medium"
                >
                  <span>{c}</span>
                  <button
                    type="button"
                    onClick={() => removeColor(c)}
                    className="text-stone-400 hover:text-rose-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {colors.length === 0 && (
                <span className="text-xs text-stone-400 italic">No colors selected (optional)</span>
              )}
            </div>

            {/* Color Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={colorInput}
                onChange={(e) => setColorInput(e.target.value)}
                placeholder="Type color & press Add"
                className="flex-1 px-3 py-2 bg-stone-50/50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-[#8B5A2B]"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addColor(colorInput);
                  }
                }}
              />
              <button
                type="button"
                onClick={() => addColor(colorInput)}
                className="px-3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-medium transition"
              >
                Add
              </button>
            </div>

            {/* Quick Suggestions */}
            <div>
              <span className="text-[10px] font-semibold text-stone-400 uppercase tracking-wider">
                Quick Suggestions:
              </span>
              <div className="flex flex-wrap gap-1 mt-1.5">
                {SUGGESTED_COLORS.map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => addColor(sc)}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-600 transition"
                  >
                    + {sc}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

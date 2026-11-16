"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Plus,
  Search,
  Eye,
  EyeOff,
  Edit2,
  Trash2,
  ExternalLink,
  Package,
  CheckCircle,
  XCircle,
  Star,
  RefreshCw,
} from "lucide-react";
import { Product } from "@/types/database";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";

export default function AdminProductsDashboard() {
  const { success: toastSuccess, error: toastError } = useToast();

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Delete modal state
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch Data
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const prodRes = await fetch("/api/admin/products");
      if (prodRes.ok) {
        const prodData = await prodRes.json();
        setProducts(prodData);
      }
    } catch (err: any) {
      toastError(err.message || "Failed to load dashboard products");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Quick Toggle Stock
  const handleToggleStock = async (product: Product) => {
    const newStatus = !product.in_stock;
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, in_stock: newStatus } : p))
    );

    try {
      const res = await fetch(`/api/admin/products/${product.id}/toggle-stock`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ in_stock: newStatus }),
      });
      if (!res.ok) throw new Error("Failed to update stock status");
      toastSuccess(
        `${product.name} marked as ${newStatus ? "In Stock" : "Sold Out"}`
      );
    } catch (err: any) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, in_stock: !newStatus } : p))
      );
      toastError(err.message);
    }
  };

  // Quick Toggle Visibility
  const handleToggleActive = async (product: Product) => {
    const newStatus = !product.is_active;
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, is_active: newStatus } : p))
    );

    try {
      const res = await fetch(`/api/admin/products/${product.id}/toggle-active`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_active: newStatus }),
      });
      if (!res.ok) throw new Error("Failed to update visibility");
      toastSuccess(
        `${product.name} is now ${newStatus ? "Visible" : "Hidden from catalog"}`
      );
    } catch (err: any) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, is_active: !newStatus } : p))
      );
      toastError(err.message);
    }
  };

  // Delete Action
  const handleDeleteConfirm = async () => {
    if (!productToDelete) return;
    setIsDeleting(true);

    try {
      const res = await fetch(`/api/admin/products/${productToDelete.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete product");

      setProducts((prev) => prev.filter((p) => p.id !== productToDelete.id));
      toastSuccess(`"${productToDelete.name}" deleted successfully.`);
      setProductToDelete(null);
    } catch (err: any) {
      toastError(err.message || "Could not delete product");
    } finally {
      setIsDeleting(false);
    }
  };

  // Filtered Products
  const filteredProducts = products.filter((p) => {
    if (!searchQuery) return true;
    return (
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.slug.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const totalCount = products.length;
  const inStockCount = products.filter((p) => p.in_stock).length;
  const featuredCount = products.filter((p) => p.is_featured).length;

  return (
    <div className="space-y-6">
      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-stone-200/80 rounded-2xl p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wider text-stone-400 font-semibold">
            Total Uploads
          </p>
          <p className="text-2xl font-serif text-stone-900 mt-1 font-semibold">
            {totalCount}
          </p>
        </div>
        <div className="bg-white border border-stone-200/80 rounded-2xl p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wider text-stone-400 font-semibold">
            In Stock
          </p>
          <p className="text-2xl font-serif text-emerald-700 mt-1 font-semibold">
            {inStockCount}
          </p>
        </div>
        <div className="bg-white border border-stone-200/80 rounded-2xl p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wider text-stone-400 font-semibold">
            Featured on Home
          </p>
          <p className="text-2xl font-serif text-[#8B5A2B] mt-1 font-semibold">
            {featuredCount}
          </p>
        </div>
        <Link
          href="/admin/orders"
          className="bg-amber-50/60 hover:bg-amber-100/70 border border-amber-200/90 rounded-2xl p-4 shadow-sm transition flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-wider text-amber-800 font-semibold">
              Orders &amp; Payments
            </p>
            <ExternalLink className="w-3.5 h-3.5 text-amber-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
          <p className="text-xs text-amber-900 font-medium mt-2">
            View QR Receipts &rarr;
          </p>
        </Link>
      </div>

      {/* Control Bar: Search & Upload Button */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white border border-stone-200/80 rounded-2xl p-4 shadow-sm">
        <div className="flex flex-1 items-center gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by title..."
              className="w-full pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
            />
          </div>

          <button
            onClick={fetchData}
            className="p-2 rounded-xl border border-stone-200 text-stone-500 hover:text-stone-900 hover:bg-stone-50 transition shrink-0"
            title="Refresh list"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Upload Product Button */}
        <Link
          href="/admin/products/new"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#8B5A2B] hover:bg-[#724822] text-white rounded-xl text-sm font-medium transition shadow-sm shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Photos & Product</span>
        </Link>
      </div>

      {/* Products Table Card */}
      <div className="bg-white border border-stone-200/80 rounded-2xl shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center text-stone-400">
            <div className="w-8 h-8 border-2 border-[#8B5A2B] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm">Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="p-12 text-center text-stone-400">
            <Package className="w-12 h-12 stroke-1 text-stone-300 mx-auto mb-3" />
            <h4 className="text-base font-medium text-stone-700">No products found</h4>
            <p className="text-xs text-stone-400 mt-1 max-w-sm mx-auto">
              Click &quot;Upload Photos &amp; Product&quot; to add your first clothing item.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-stone-50/80 border-b border-stone-200 text-stone-500 text-xs uppercase tracking-wider font-semibold">
                  <th className="py-3.5 px-4">Photo & Product</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4 text-center">Stock</th>
                  <th className="py-3.5 px-4 text-center">Visibility</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredProducts.map((p) => {
                  const thumbnail =
                    p.images && p.images.length > 0
                      ? p.images[0].url
                      : "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.27.jpeg";

                  return (
                    <tr
                      key={p.id}
                      className={`hover:bg-stone-50/70 transition-colors ${
                        !p.is_active ? "opacity-60 bg-stone-50/30" : ""
                      }`}
                    >
                      {/* Product Thumbnail & Name */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-14 h-18 rounded-lg overflow-hidden bg-stone-100 shrink-0 border border-stone-200 shadow-sm">
                            <Image
                              src={thumbnail}
                              alt={p.name}
                              fill
                              className="object-cover"
                            />
                            {p.images && p.images.length > 1 && (
                              <span className="absolute bottom-1 right-1 bg-stone-900/80 text-white text-[9px] px-1 rounded font-mono">
                                +{p.images.length - 1}
                              </span>
                            )}
                          </div>
                          <div className="min-w-0 max-w-sm">
                            <div className="flex items-center gap-1.5">
                              <span className="font-medium text-stone-900 truncate">
                                {p.name}
                              </span>
                              {p.is_featured && (
                                <span title="Featured on home">
                                  <Star className="w-3.5 h-3.5 text-[#8B5A2B] fill-[#8B5A2B] shrink-0" />
                                </span>
                              )}
                            </div>
                            <span className="text-xs text-stone-400 font-mono block truncate">
                              /{p.slug}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Price */}
                      <td className="py-3 px-4">
                        <div className="font-semibold text-stone-900 font-serif text-base">
                          ₹{p.price.toLocaleString("en-IN")}
                        </div>
                        {p.compare_at_price && p.compare_at_price > p.price && (
                          <div className="text-xs text-stone-400 line-through">
                            ₹{p.compare_at_price.toLocaleString("en-IN")}
                          </div>
                        )}
                      </td>

                      {/* Stock Toggle Button */}
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleToggleStock(p)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition ${
                            p.in_stock
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                              : "bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100"
                          }`}
                        >
                          {p.in_stock ? (
                            <>
                              <CheckCircle className="w-3 h-3 text-emerald-600" />
                              <span>In Stock</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-3 h-3 text-rose-600" />
                              <span>Sold Out</span>
                            </>
                          )}
                        </button>
                      </td>

                      {/* Visibility Toggle Button */}
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleToggleActive(p)}
                          className={`p-1.5 rounded-lg transition ${
                            p.is_active
                              ? "text-stone-600 hover:text-stone-900 hover:bg-stone-100"
                              : "text-stone-400 hover:text-stone-700 hover:bg-stone-200"
                          }`}
                          title={p.is_active ? "Hide product" : "Show product"}
                        >
                          {p.is_active ? (
                            <Eye className="w-4 h-4 text-emerald-700" />
                          ) : (
                            <EyeOff className="w-4 h-4 text-stone-400" />
                          )}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            href={`/product/${p.slug}`}
                            target="_blank"
                            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition"
                            title="View on store"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Link>
                          <Link
                            href={`/admin/products/${p.id}/edit`}
                            className="p-1.5 rounded-lg text-stone-600 hover:text-[#8B5A2B] hover:bg-stone-100 transition"
                            title="Edit product"
                          >
                            <Edit2 className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => setProductToDelete(p)}
                            className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition"
                            title="Delete product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(productToDelete)}
        onClose={() => setProductToDelete(null)}
        title="Delete Product"
        description={`Are you sure you want to permanently delete "${productToDelete?.name}"?`}
        confirmText="Yes, Delete Product"
        isDestructive={true}
        isLoading={isDeleting}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Plus, Edit2, Trash2, FolderTree, Loader2, Upload } from "lucide-react";
import { Category } from "@/types/database";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { uploadProductImage } from "@/lib/storage";

export default function AdminCategoriesPage() {
  const { success: toastSuccess, error: toastError } = useToast();

  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // New Category Form State
  const [newName, setNewName] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Edit State
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [editName, setEditName] = useState("");
  const [editImageUrl, setEditImageUrl] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  // Delete State
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchCategories = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/categories");
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch (err: any) {
      toastError(err.message || "Failed to load categories");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Upload image for category
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, isForEdit = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      const url = await uploadProductImage(file);
      if (isForEdit) {
        setEditImageUrl(url);
      } else {
        setNewImageUrl(url);
      }
      toastSuccess("Category image uploaded!");
    } catch (err: any) {
      toastError(err.message || "Failed to upload image");
    } finally {
      setIsUploadingImage(false);
    }
  };

  // Add Category
  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) {
      toastError("Please enter a category name");
      return;
    }

    setIsAdding(true);
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName.trim(),
          image_url: newImageUrl.trim() || undefined,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to create category");
      }

      const created = await res.json();
      setCategories((prev) => [...prev, created]);
      setNewName("");
      setNewImageUrl("");
      toastSuccess(`Category "${created.name}" created!`);
    } catch (err: any) {
      toastError(err.message);
    } finally {
      setIsAdding(false);
    }
  };

  // Open Edit Modal
  const openEditModal = (cat: Category) => {
    setEditingCategory(cat);
    setEditName(cat.name);
    setEditImageUrl(cat.image_url || "");
  };

  // Submit Edit
  const handleUpdateCategory = async () => {
    if (!editingCategory || !editName.trim()) return;

    setIsUpdating(true);
    try {
      const res = await fetch(`/api/admin/categories/${editingCategory.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editName.trim(),
          image_url: editImageUrl.trim() || null,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to update category");
      }

      const updated = await res.json();
      setCategories((prev) =>
        prev.map((c) => (c.id === editingCategory.id ? updated : c))
      );
      toastSuccess(`Category renamed to "${updated.name}"`);
      setEditingCategory(null);
    } catch (err: any) {
      toastError(err.message);
    } finally {
      setIsUpdating(false);
    }
  };

  // Confirm Delete
  const handleDeleteCategory = async () => {
    if (!categoryToDelete) return;

    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/categories/${categoryToDelete.id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to delete category");
      }

      setCategories((prev) => prev.filter((c) => c.id !== categoryToDelete.id));
      toastSuccess(`Category "${categoryToDelete.name}" deleted.`);
      setCategoryToDelete(null);
    } catch (err: any) {
      toastError(err.message);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-serif text-stone-900">Manage Categories</h2>
        <p className="text-xs text-stone-500 mt-1">
          Add, rename, and organize clothing categories shown on your storefront.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Create Category Form Card */}
        <div className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-sm h-fit space-y-4">
          <div className="flex items-center gap-2">
            <FolderTree className="w-5 h-5 text-[#8B5A2B]" />
            <h3 className="text-base font-semibold text-stone-900">Add New Category</h3>
          </div>

          <form onSubmit={handleAddCategory} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                Category Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Wedding Silk Sarees"
                required
                className="w-full px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                Cover Photo URL (Optional)
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="flex-1 px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
                />
                <label className="p-2.5 bg-stone-100 hover:bg-stone-200 border border-stone-200 rounded-xl cursor-pointer text-stone-600 transition flex items-center justify-center shrink-0">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, false)}
                    className="hidden"
                    disabled={isUploadingImage}
                  />
                  {isUploadingImage ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#8B5A2B]" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                </label>
              </div>
            </div>

            {newImageUrl && (
              <div className="relative w-full h-32 rounded-xl overflow-hidden border border-stone-200 bg-stone-50">
                <Image
                  src={newImageUrl}
                  alt="Category preview"
                  fill
                  className="object-cover"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isAdding}
              className="w-full py-2.5 px-4 bg-[#8B5A2B] hover:bg-[#724822] text-white rounded-xl text-sm font-medium transition shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isAdding ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              <span>{isAdding ? "Adding..." : "Add Category"}</span>
            </button>
          </form>
        </div>

        {/* Categories List Card */}
        <div className="lg:col-span-2 bg-white border border-stone-200/80 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-5 border-b border-stone-100 flex items-center justify-between">
            <h3 className="text-base font-semibold text-stone-900">
              Active Categories ({categories.length})
            </h3>
          </div>

          {isLoading ? (
            <div className="p-12 text-center text-stone-400">
              <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-[#8B5A2B]" />
              <p className="text-xs">Loading categories...</p>
            </div>
          ) : categories.length === 0 ? (
            <div className="p-12 text-center text-stone-400">
              <FolderTree className="w-10 h-10 text-stone-300 mx-auto mb-2" />
              <p className="text-sm font-medium text-stone-600">No categories created yet</p>
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="p-4 flex items-center justify-between hover:bg-stone-50/70 transition gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-stone-100 border border-stone-200 shrink-0">
                      {cat.image_url ? (
                        <Image
                          src={cat.image_url}
                          alt={cat.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-stone-400 font-serif font-bold text-base">
                          {cat.name.charAt(0)}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-sm font-medium text-stone-900 truncate">
                        {cat.name}
                      </h4>
                      <p className="text-xs text-stone-400 font-mono">/{cat.slug}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditModal(cat)}
                      className="p-2 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition"
                      title="Edit Category"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCategoryToDelete(cat)}
                      className="p-2 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition"
                      title="Delete Category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edit Category Modal */}
      <Modal
        isOpen={Boolean(editingCategory)}
        onClose={() => setEditingCategory(null)}
        title="Rename Category"
        confirmText="Save Changes"
        isLoading={isUpdating}
        onConfirm={handleUpdateCategory}
      >
        <div className="space-y-4 pt-2">
          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
              Category Name
            </label>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              required
              className="w-full px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#8B5A2B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
              Cover Image URL
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={editImageUrl}
                onChange={(e) => setEditImageUrl(e.target.value)}
                placeholder="https://..."
                className="flex-1 px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#8B5A2B]"
              />
              <label className="p-2.5 bg-stone-100 hover:bg-stone-200 border border-stone-200 rounded-xl cursor-pointer text-stone-600 transition flex items-center justify-center shrink-0">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, true)}
                  className="hidden"
                  disabled={isUploadingImage}
                />
                {isUploadingImage ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#8B5A2B]" />
                ) : (
                  <Upload className="w-4 h-4" />
                )}
              </label>
            </div>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(categoryToDelete)}
        onClose={() => setCategoryToDelete(null)}
        title="Delete Category"
        description={`Are you sure you want to delete "${categoryToDelete?.name}"? Products assigned to this category will become Uncategorized.`}
        confirmText="Yes, Delete"
        isDestructive={true}
        isLoading={isDeleting}
        onConfirm={handleDeleteCategory}
      />
    </div>
  );
}

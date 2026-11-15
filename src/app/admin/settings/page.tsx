"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Settings,
  Phone,
  Store,
  Sparkles,
  MapPin,
  Globe,
  Upload,
  Loader2,
  Save,
  CheckCircle2,
} from "lucide-react";
import { SiteSettings } from "@/types/database";
import { useToast } from "@/components/ui/toast";
import { uploadProductImage } from "@/lib/storage";

export default function AdminSettingsPage() {
  const { success: toastSuccess, error: toastError } = useToast();

  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingHero, setIsUploadingHero] = useState(false);

  // Form State
  const [storeName, setStoreName] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [heroHeading, setHeroHeading] = useState("");
  const [heroSubheading, setHeroSubheading] = useState("");
  const [heroImageUrl, setHeroImageUrl] = useState("");
  const [accentColor, setAccentColor] = useState("#8B5A2B");
  const [aboutText, setAboutText] = useState("");
  const [instagramUrl, setInstagramUrl] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => res.json())
      .then((data: SiteSettings) => {
        setSettings(data);
        setStoreName(data.store_name || "Angel clothing store");
        setWhatsappNumber(data.whatsapp_number || "+91 80055 69950");
        setHeroHeading(data.hero_heading || "Timeless Elegance, Handcrafted For You");
        setHeroSubheading(data.hero_subheading || "");
        setHeroImageUrl(data.hero_image_url || "");
        setAccentColor(data.accent_color || "#8B5A2B");
        setAboutText(data.about_text || "");
        setInstagramUrl(
          data.instagram_url ||
            "https://www.instagram.com/angel_woman_kids_store?vrfl=M2k0eGMwMjdjdjY2"
        );
        setAddress(
          data.address ||
            "Baraf Khana, Plot No 27, Gurudwara Rd, Sadar Bazar, Civil Lines, Gurugram, Haryana 122001"
        );
      })
      .catch((err) => {
        console.error("Failed to load settings:", err);
        toastError("Could not load current settings");
      })
      .finally(() => setIsLoading(false));
  }, []);

  const handleHeroImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingHero(true);
    try {
      const url = await uploadProductImage(file);
      setHeroImageUrl(url);
      toastSuccess("Hero image uploaded!");
    } catch (err: any) {
      toastError(err.message || "Failed to upload hero image");
    } finally {
      setIsUploadingHero(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      // Clean WhatsApp number: remove +, spaces, dashes
      const cleanWhatsApp = whatsappNumber.replace(/[^0-9]/g, "");

      const payload: Partial<SiteSettings> = {
        store_name: storeName.trim(),
        whatsapp_number: cleanWhatsApp,
        hero_heading: heroHeading.trim(),
        hero_subheading: heroSubheading.trim(),
        hero_image_url: heroImageUrl.trim(),
        accent_color: accentColor,
        about_text: aboutText.trim(),
        instagram_url: instagramUrl.trim(),
        address: address.trim(),
      };

      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to update settings");
      }

      const updated = await res.json();
      setSettings(updated);
      toastSuccess("Store settings updated successfully!");
    } catch (err: any) {
      toastError(err.message || "Failed to save settings");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="p-16 text-center text-stone-400">
        <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3 text-[#8B5A2B]" />
        <p className="text-sm">Loading store configuration...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-8 pb-16">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <h2 className="text-2xl font-serif text-stone-900">Store Settings</h2>
          <p className="text-xs text-stone-500 mt-1">
            Configure your brand details, WhatsApp order destination, hero section, and social links.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-2.5 text-sm font-medium text-white bg-[#8B5A2B] hover:bg-[#724822] rounded-xl transition shadow-sm disabled:opacity-50 flex items-center gap-2 shrink-0"
        >
          {isSaving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          <span>{isSaving ? "Saving..." : "Save Settings"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Brand & WhatsApp Settings */}
        <div className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-stone-100">
            <Store className="w-5 h-5 text-[#8B5A2B]" />
            <h3 className="text-base font-semibold text-stone-900">Brand & Ordering Details</h3>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
              Store Display Name
            </label>
            <input
              type="text"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              required
              className="w-full px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
              WhatsApp Order Number (International format, no +)
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="918005569950"
                required
                className="w-full pl-10 pr-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition font-mono"
              />
            </div>
            <p className="text-xs text-stone-400 mt-1">
              Example for India: <code className="bg-stone-100 px-1 py-0.5 rounded text-stone-600">918005569950</code> (Country code 91 + 10 digit number).
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
              Accent Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
                className="w-10 h-10 rounded-xl cursor-pointer border border-stone-200 p-0.5 bg-stone-50"
              />
              <input
                type="text"
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
                className="w-32 px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-mono focus:outline-none"
              />
              <span className="text-xs text-stone-400">Used for highlights and badges</span>
            </div>
          </div>
        </div>

        {/* Hero Section Configuration */}
        <div className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-stone-100">
            <Sparkles className="w-5 h-5 text-[#8B5A2B]" />
            <h3 className="text-base font-semibold text-stone-900">Homepage Hero Banner</h3>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
              Hero Heading
            </label>
            <input
              type="text"
              value={heroHeading}
              onChange={(e) => setHeroHeading(e.target.value)}
              className="w-full px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
              Hero Subtitle
            </label>
            <textarea
              value={heroSubheading}
              onChange={(e) => setHeroSubheading(e.target.value)}
              rows={2}
              className="w-full px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
              Hero Background Image
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={heroImageUrl}
                onChange={(e) => setHeroImageUrl(e.target.value)}
                placeholder="https://..."
                className="flex-1 px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
              />
              <label className="p-2.5 bg-stone-100 hover:bg-stone-200 border border-stone-200 rounded-xl cursor-pointer text-stone-600 transition flex items-center justify-center shrink-0">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleHeroImageUpload}
                  className="hidden"
                  disabled={isUploadingHero}
                />
                {isUploadingHero ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#8B5A2B]" />
                ) : (
                  <Upload className="w-4 h-4" />
                )}
              </label>
            </div>
            {heroImageUrl && (
              <div className="relative w-full h-32 rounded-xl overflow-hidden border border-stone-200 mt-2 bg-stone-50">
                <Image
                  src={heroImageUrl}
                  alt="Hero preview"
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>

        {/* About Section & Social/Location */}
        <div className="lg:col-span-2 bg-white border border-stone-200/80 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-stone-100">
            <MapPin className="w-5 h-5 text-[#8B5A2B]" />
            <h3 className="text-base font-semibold text-stone-900">About & Contact Information</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                About the Store
              </label>
              <textarea
                value={aboutText}
                onChange={(e) => setAboutText(e.target.value)}
                rows={4}
                placeholder="Brief editorial brand story..."
                className="w-full px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
              />
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                  Physical Store Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Baraf Khana, Plot No 27, Gurudwara Rd, Sadar Bazar, Civil Lines, Gurugram, Haryana 122001"
                  className="w-full px-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                  Instagram Profile URL
                </label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    value={instagramUrl}
                    onChange={(e) => setInstagramUrl(e.target.value)}
                    placeholder="https://www.instagram.com/angel_woman_kids_store?vrfl=M2k0eGMwMjdjdjY2"
                    className="w-full pl-10 pr-4 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Lock, Eye, EyeOff, ArrowRight, UserCheck } from "lucide-react";
import { useToast } from "@/components/ui/toast";

export default function AdminLoginPage() {
  const router = useRouter();
  const { error: toastError, success: toastSuccess } = useToast();

  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminId.trim()) {
      toastError("Please enter your Admin ID.");
      return;
    }
    if (!password) {
      toastError("Please enter your admin password.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminId: adminId.trim(), password }),
      });

      let data: any = {};
      try {
        data = await res.json();
      } catch {
        data = { error: res.statusText || "Server error. Please try again." };
      }

      if (!res.ok) {
        throw new Error(data.error || "Incorrect Admin ID or Password.");
      }

      toastSuccess("Welcome back, Admin!");
      router.push("/admin");
      router.refresh();
    } catch (err: any) {
      toastError(err.message || "Incorrect Admin ID or Password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#FAF9F6]">
      <div className="max-w-md w-full">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#8B5A2B]/10 text-[#8B5A2B] mb-4 border border-[#8B5A2B]/20 shadow-sm">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-serif tracking-wider font-semibold text-stone-900">
            Angel clothing store
          </h1>
          <p className="text-xs uppercase tracking-widest text-[#8B5A2B] font-semibold mt-1">
            Store Management Portal
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white border border-stone-200/80 rounded-2xl p-8 shadow-xl shadow-stone-200/40">
          <div className="mb-6">
            <h2 className="text-xl font-medium font-serif text-stone-900">Admin Sign In</h2>
            <p className="text-xs text-stone-500 mt-1">
              Enter your Admin ID and secure password to access the store management dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Admin ID Field */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                Admin ID
              </label>
              <div className="relative">
                <UserCheck className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  placeholder="Enter your Admin ID (e.g. angel_admin)"
                  autoComplete="username"
                  autoFocus
                  required
                  className="w-full pl-10 pr-4 py-3 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
                />
              </div>
            </div>

            {/* Admin Password Field */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                Admin Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  autoComplete="current-password"
                  required
                  className="w-full pl-10 pr-10 py-3 bg-stone-50/50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B] transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 flex items-center justify-center gap-2 py-3 px-4 bg-[#8B5A2B] hover:bg-[#724822] text-white rounded-xl text-sm font-medium transition shadow-md shadow-[#8B5A2B]/10 disabled:opacity-50"
            >
              <span>{isLoading ? "Verifying..." : "Sign In to Admin"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-stone-100 text-center">
            <p className="text-xs text-stone-400">
              Restricted area for Angel clothing store administrators only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

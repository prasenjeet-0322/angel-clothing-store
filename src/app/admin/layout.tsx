"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { ToastProvider } from "@/components/ui/toast";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // For login page, don't show admin navigation layout
  if (pathname === "/admin/login") {
    return (
      <ToastProvider>
        <div className="min-h-screen bg-[#FAF9F6]">{children}</div>
      </ToastProvider>
    );
  }

  // Derive header title from current pathname
  const getHeaderTitle = () => {
    if (pathname === "/admin") return "Catalog Products";
    if (pathname === "/admin/products/new") return "Add New Product";
    if (pathname.includes("/edit")) return "Edit Product";
    if (pathname === "/admin/categories") return "Category Manager";
    if (pathname === "/admin/settings") return "Store Settings";
    return "Admin Dashboard";
  };

  return (
    <ToastProvider>
      <div className="flex h-screen bg-[#FAF9F6] overflow-hidden text-[#1C1917]">
        {/* Desktop Sidebar */}
        <div className="hidden lg:flex shrink-0">
          <AdminSidebar />
        </div>

        {/* Mobile Sidebar Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative flex flex-col z-10 w-64 max-w-full">
              <AdminSidebar onCloseMobile={() => setMobileMenuOpen(false)} />
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <AdminHeader
            title={getHeaderTitle()}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
          />
          <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#FAF9F6]">
            <div className="max-w-7xl mx-auto">{children}</div>
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}

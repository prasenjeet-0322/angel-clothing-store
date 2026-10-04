"use client";

import React, { useState } from "react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

interface FloatingWhatsAppProps {
  whatsappNumber?: string;
  storeName?: string;
}

export function FloatingWhatsApp({
  whatsappNumber = "917240302469",
  storeName = "Sanvi Clothing Store",
}: FloatingWhatsAppProps) {
  const [isHovered, setIsHovered] = useState(false);

  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, "");
  const enquiryUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    `Hi ${storeName}, I have an enquiry about your collection.`
  )}`;

  return (
    <div className="hidden md:flex fixed bottom-6 right-6 z-40 items-center">
      {/* Tooltip on hover */}
      <div
        className={`hidden sm:block mr-3 px-3 py-1.5 rounded-full bg-white border border-stone-200 shadow-md text-xs font-medium text-stone-700 transition-all duration-300 pointer-events-none ${
          isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"
        }`}
      >
        Chat on WhatsApp
      </div>

      <a
        href={enquiryUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="Contact on WhatsApp"
      >
        {/* Subtle Ping Animation */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-30 animate-ping pointer-events-none" />

        <WhatsAppIcon className="w-8 h-8 relative z-10 transition-transform group-hover:scale-110" />
      </a>
    </div>
  );
}

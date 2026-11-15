import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { ToastProvider } from "@/components/ui/toast";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://angel-clothing-store.vercel.app"
  ),
  title: {
    default: "Angel clothing store | Curated Luxury Ethnic Wear",
    template: "%s | Angel clothing store",
  },
  description:
    "Angel clothing store - Discover handcrafted sarees, suits, and designer ethnic wear. Exclusive artisanal Indian fashion with direct WhatsApp ordering.",
  keywords: [
    "Angel clothing store",
    "angel clothing",
    "designer sarees",
    "bridal lehenga",
    "ethnic wear",
    "pure cotton suits",
    "luxury fashion",
  ],
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Angel clothing store | Curated Luxury Ethnic Wear",
    description: "Angel clothing store - Handcrafted sarees, pure cotton suits, and luxury couture.",
    siteName: "Angel clothing store",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Angel clothing store Logo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-[#FAF9F6] text-[#1C1917] selection:bg-[#F5EDE6] selection:text-[#8B5A2B] pb-16 md:pb-0">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}

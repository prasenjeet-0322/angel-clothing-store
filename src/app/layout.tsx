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
    process.env.NEXT_PUBLIC_SITE_URL || "https://sanvi-clothing-store.vercel.app"
  ),
  title: {
    default: "Sanvi Clothing Store | Curated Luxury Ethnic Wear",
    template: "%s | Sanvi Clothing Store",
  },
  description:
    "Discover handcrafted sarees, bridal lehengas, and designer couture. Exclusive artisanal Indian fashion with direct WhatsApp ordering.",
  keywords: [
    "Sanvi clothing store",
    "designer sarees",
    "bridal lehenga",
    "ethnic wear",
    "anarkali suit",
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
    title: "Sanvi Clothing Store | Curated Luxury Ethnic Wear",
    description: "Discover handcrafted sarees, bridal lehengas, and designer couture.",
    siteName: "Sanvi Clothing Store",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Sanvi Clothing Store Logo",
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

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

const isSiteActive = process.env.NEXT_PUBLIC_SITE_ACTIVE === "true";

export const metadata: Metadata = isSiteActive
  ? {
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
      openGraph: {
        title: "Angel clothing store | Curated Luxury Ethnic Wear",
        description: "Angel clothing store - Handcrafted sarees, pure cotton suits, and luxury couture.",
        siteName: "Angel clothing store",
        locale: "en_IN",
        type: "website",
        images: [
          {
            url: "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.27.jpeg",
            width: 1200,
            height: 1600,
            alt: "Angel clothing store Curated Collection",
          },
        ],
      },
    }
  : {
      title: "Website Temporarily Unavailable",
      description:
        "This website has been taken down due to unpaid development work. For website development inquiries, contact +91 8445232346.",
      robots: {
        index: false,
        follow: false,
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
        {isSiteActive ? (
          <ToastProvider>{children}</ToastProvider>
        ) : (
          <main className="flex-1 flex items-center justify-center px-6 py-16">
            <div className="max-w-lg w-full text-center space-y-5 rounded-2xl border border-stone-200 bg-white p-10 shadow-xs">
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
                Website Temporarily Unavailable
              </h1>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                As the client didn&apos;t pay me for this website and blocked me thinking I
                couldn&apos;t do anything, I took it down.
              </p>
              <div className="pt-2 border-t border-stone-100">
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  If you want me to build a website for you, contact me:
                </p>
                <a
                  href="tel:+918445232346"
                  className="inline-block mt-2 text-lg font-semibold text-stone-900 hover:text-[#8B5A2B] transition-colors"
                >
                  +91 8445232346
                </a>
              </div>
            </div>
          </main>
        )}
      </body>
    </html>
  );
}

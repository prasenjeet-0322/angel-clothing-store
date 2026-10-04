import { Category, Product, SiteSettings } from "@/types/database";

export const initialSiteSettings: SiteSettings = {
  id: "default",
  store_name: "Sanvi Clothing Store",
  whatsapp_number: "917240302469",
  hero_heading: "Timeless Elegance, Handcrafted For You",
  hero_subheading:
    "Discover our curated collection of luxury ethnic wear, handcrafted sarees, and bridal couture designed with modern sophistication.",
  hero_image_url:
    "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1600&auto=format&fit=crop",
  accent_color: "#8B5A2B",
  about_text:
    "Sanvi Clothing Store brings you an exclusive curation of artisanal fashion, blending heritage handloom weaves with contemporary silhouettes for memorable celebrations. Each garment is selected with an eye for luxurious drapery, intricate handcraft, and enduring beauty.",
  instagram_url: "https://instagram.com/sanviclothing",
  address: "Plot 42, Heritage Avenue, Jubilee Hills, Hyderabad",
  updated_at: new Date().toISOString(),
};

export const initialCategories: Category[] = [
  {
    id: "c1",
    name: "Heritage Sarees",
    slug: "heritage-sarees",
    image_url:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
    display_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "c2",
    name: "Bridal Lehengas",
    slug: "bridal-lehengas",
    image_url:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=800&auto=format&fit=crop",
    display_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "c3",
    name: "Designer Anarkalis & Suits",
    slug: "designer-anarkalis-suits",
    image_url:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop",
    display_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "c4",
    name: "Indo-Western Couture",
    slug: "indo-western-couture",
    image_url:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop",
    display_order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const initialProducts: Product[] = [
  {
    id: "p1",
    name: "Kanjivaram Pure Silk Zari Saree",
    slug: "kanjivaram-pure-silk-zari-saree",
    price: 24500,
    compare_at_price: 28900,
    description:
      "Handwoven in pure mulberry silk with authentic gold zari floral jaal and a rich contrast pallu. Comes with an unstitched matching blouse piece with detailed border work.",
    category_id: "c1",
    category_name: "Heritage Sarees",
    category_slug: "heritage-sarees",
    sizes: ["Free Size"],
    colors: ["Crimson Red", "Royal Emerald", "Mustard Gold"],
    in_stock: true,
    is_featured: true,
    is_active: true,
    created_at: "2026-03-01T10:00:00Z",
    updated_at: "2026-03-01T10:00:00Z",
    images: [
      {
        url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Kanjivaram Saree front drape",
      },
      {
        url: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop",
        order: 1,
        alt: "Kanjivaram Saree zari detail",
      },
    ],
  },
  {
    id: "p2",
    name: "Noor Velvet Hand-Embroidered Lehenga",
    slug: "noor-velvet-hand-embroidered-lehenga",
    price: 48000,
    compare_at_price: 55000,
    description:
      "Exquisite deep maroon micro-velvet bridal lehenga adorned with zardozi, tilla, and sequin hand-embroidery. Accompanied by a sheer organza dupatta and sculpted sweetheart blouse.",
    category_id: "c2",
    category_name: "Bridal Lehengas",
    category_slug: "bridal-lehengas",
    sizes: ["S", "M", "L", "Custom"],
    colors: ["Deep Wine", "Midnight Navy"],
    in_stock: true,
    is_featured: true,
    is_active: true,
    created_at: "2026-03-02T10:00:00Z",
    updated_at: "2026-03-02T10:00:00Z",
    images: [
      {
        url: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Velvet Lehenga bridal portrait",
      },
      {
        url: "https://images.unsplash.com/photo-1546804784-896d0dca3805?q=80&w=1200&auto=format&fit=crop",
        order: 1,
        alt: "Hand embroidery zardozi detail",
      },
    ],
  },
  {
    id: "p3",
    name: "Gulbagh Organza Embroidered Saree",
    slug: "gulbagh-organza-embroidered-saree",
    price: 14200,
    compare_at_price: 17500,
    description:
      "Delicate pastel blush organza saree featuring hand-painted floral motifs embellished with fine gota patti and pearl scalloped borders. Ethereal and weightless for festive soirees.",
    category_id: "c1",
    category_name: "Heritage Sarees",
    category_slug: "heritage-sarees",
    sizes: ["Free Size"],
    colors: ["Blush Pink", "Mint Sage", "Lavender Mist"],
    in_stock: true,
    is_featured: true,
    is_active: true,
    created_at: "2026-03-03T10:00:00Z",
    updated_at: "2026-03-03T10:00:00Z",
    images: [
      {
        url: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Organza pastel saree model",
      },
      {
        url: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=1200&auto=format&fit=crop",
        order: 1,
        alt: "Pearl border and floral print close-up",
      },
    ],
  },
  {
    id: "p4",
    name: "Mehrunissa Raw Silk Anarkali Set",
    slug: "mehrunissa-raw-silk-anarkali-set",
    price: 19800,
    compare_at_price: 22500,
    description:
      "Floor-length emerald raw silk anarkali with intricate marodi thread work on the yoke, paired with churidar pants and a banarasi tissue dupatta with kiran edging.",
    category_id: "c3",
    category_name: "Designer Anarkalis & Suits",
    category_slug: "designer-anarkalis-suits",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Emerald Green", "Cobalt Blue"],
    in_stock: true,
    is_featured: true,
    is_active: true,
    created_at: "2026-03-04T10:00:00Z",
    updated_at: "2026-03-04T10:00:00Z",
    images: [
      {
        url: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Emerald green anarkali silhouette",
      },
    ],
  },
  {
    id: "p5",
    name: "Zohra Chanderi Silk Angrakha Kurti Set",
    slug: "zohra-chanderi-silk-angrakha-kurti-set",
    price: 11500,
    compare_at_price: 13800,
    description:
      "Classic Angrakha cut tailored in handspun ivory Chanderi silk with delicate thread embroidery, tassel ties, straight silk pants, and an ombre printed dupatta.",
    category_id: "c3",
    category_name: "Designer Anarkalis & Suits",
    category_slug: "designer-anarkalis-suits",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Ivory Gold", "Powder Blue"],
    in_stock: true,
    is_featured: false,
    is_active: true,
    created_at: "2026-03-05T10:00:00Z",
    updated_at: "2026-03-05T10:00:00Z",
    images: [
      {
        url: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Ivory angrakha suit full length",
      },
    ],
  },
  {
    id: "p6",
    name: "Aria Draped Cape & Sharara Set",
    slug: "aria-draped-cape-and-sharara-set",
    price: 22900,
    compare_at_price: 26000,
    description:
      "Modern cocktail wear silhouette featuring a pre-draped georgette cape jacket with cutdana work, over a structured bustier and flared palazzo sharara.",
    category_id: "c4",
    category_name: "Indo-Western Couture",
    category_slug: "indo-western-couture",
    sizes: ["S", "M", "L"],
    colors: ["Champagne Gold", "Rose Gold", "Charcoal Slate"],
    in_stock: true,
    is_featured: true,
    is_active: true,
    created_at: "2026-03-06T10:00:00Z",
    updated_at: "2026-03-06T10:00:00Z",
    images: [
      {
        url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Contemporary draped cape ensemble",
      },
      {
        url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
        order: 1,
        alt: "Bustier and embellishment detail",
      },
    ],
  },
  {
    id: "p7",
    name: "Rani Banarasi Georgette Saree",
    slug: "rani-banarasi-georgette-saree",
    price: 16900,
    compare_at_price: 19900,
    description:
      "Vibrant magenta Banarasi khaddi georgette saree with intricate gold and antique silver zari booti. Soft, fluid drape ideal for destination weddings and receptions.",
    category_id: "c1",
    category_name: "Heritage Sarees",
    category_slug: "heritage-sarees",
    sizes: ["Free Size"],
    colors: ["Rani Pink", "Turquoise Teal"],
    in_stock: false, // Demonstrates SOLD OUT state
    is_featured: false,
    is_active: true,
    created_at: "2026-03-07T10:00:00Z",
    updated_at: "2026-03-07T10:00:00Z",
    images: [
      {
        url: "https://images.unsplash.com/photo-1610030469668-9653db3c64c7?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Rani pink Banarasi georgette saree",
      },
    ],
  },
  {
    id: "p8",
    name: "Miraya Contemporary Pre-Stitched Saree Gown",
    slug: "miraya-contemporary-pre-stitched-saree-gown",
    price: 27500,
    compare_at_price: 32000,
    description:
      "Effortless luxury in a ready-to-wear pre-pleated satin georgette saree gown with an asymmetric embroidered corset bodice and floor-grazing pallu trail.",
    category_id: "c4",
    category_name: "Indo-Western Couture",
    category_slug: "indo-western-couture",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Olive Taupe", "Burgundy Wine"],
    in_stock: true,
    is_featured: true,
    is_active: true,
    created_at: "2026-03-08T10:00:00Z",
    updated_at: "2026-03-08T10:00:00Z",
    images: [
      {
        url: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Couture saree gown front view",
      },
      {
        url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
        order: 1,
        alt: "Corset bodice back detail",
      },
    ],
  },
];

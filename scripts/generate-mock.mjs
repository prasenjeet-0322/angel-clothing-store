import fs from "fs";
import path from "path";

const imagesDir = path.resolve("public/product-images");
const rawFiles = fs.readdirSync(imagesDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

const groups = {};
for (const file of rawFiles) {
  const match = file.match(/WhatsApp Image \d{4}-\d{2}-\d{2} at (\d{2}\.\d{2}\.\d{2})/);
  const key = match ? match[1] : file;
  if (!groups[key]) groups[key] = [];
  groups[key].push(file);
}

const DEFAULT_CAPTION = "Good quality / pure cotton / all sizes available";
const FLAT_PRICE = 550;

const products = Object.keys(groups).sort().map((groupKey, index) => {
  const numStr = String(index + 1).padStart(2, "0");
  const fileList = groups[groupKey];
  fileList.sort((a, b) => {
    const aHasParen = /\(\d+\)/.test(a);
    const bHasParen = /\(\d+\)/.test(b);
    if (!aHasParen && bHasParen) return -1;
    if (aHasParen && !bHasParen) return 1;
    return a.localeCompare(b);
  });

  const images = fileList.map((file, imgIdx) => ({
    url: `/product-images/${encodeURIComponent(file)}`,
    order: imgIdx,
    alt: `Pure Cotton Suit #${numStr} photo ${imgIdx + 1}`,
  }));

  return {
    id: `pure-cotton-suit-${numStr}`,
    name: `Pure Cotton Suit Set #${numStr}`,
    slug: `pure-cotton-suit-${numStr}`,
    price: FLAT_PRICE,
    compare_at_price: null,
    description: DEFAULT_CAPTION,
    category_id: null,
    sizes: ["All sizes available"],
    colors: ["Discussed on WhatsApp"],
    in_stock: true,
    is_featured: index < 12,
    is_active: true,
    created_at: new Date(Date.now() - index * 60000).toISOString(),
    updated_at: new Date().toISOString(),
    images,
  };
});

const heroFirstImage = products[0]?.images[0]?.url || "";

const code = `import { Product, SiteSettings } from "@/types/database";

export const initialSiteSettings: SiteSettings = {
  id: "default",
  store_name: "Sanvi Clothing Store",
  whatsapp_number: "917240302469",
  hero_heading: "Pure Cotton Collections at ₹550",
  hero_subheading: "Good quality / pure cotton / all sizes available. Discuss details and order directly on WhatsApp.",
  hero_image_url: ${JSON.stringify(heroFirstImage)},
  accent_color: "#8B5A2B",
  about_text: "Sanvi Clothing Store brings you everyday elegance with our signature pure cotton collections at flat ₹550. Good quality fabric, comfortable fit, all sizes available. Discuss colors and sizes directly with us on WhatsApp.",
  instagram_url: "https://www.instagram.com/sanvi_cllothing_store?stkn=M2xrMWE3bXVvMWZm",
  address: "Chairman Kandasamy Nagar, No. 78A, 3rd St, Palayakadu, Tiruppur, Tamil Nadu 641601",
  updated_at: new Date().toISOString(),
};

export const initialCategories = [];

export const initialProducts: Product[] = ${JSON.stringify(products, null, 2)};
`;

fs.writeFileSync("src/lib/mock-data.ts", code, "utf8");
console.log(`Successfully updated src/lib/mock-data.ts with ${products.length} real products.`);

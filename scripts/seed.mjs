import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
let privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY;

if (privateKey) {
  privateKey = privateKey.replace(/\\n/g, "\n");
}

let serviceAccount = null;
const localKeyPath = path.resolve("serviceAccountKey.json");
if (fs.existsSync(localKeyPath)) {
  serviceAccount = JSON.parse(fs.readFileSync(localKeyPath, "utf8"));
  console.log("Using local serviceAccountKey.json");
}

if (!getApps().length) {
  if (serviceAccount) {
    initializeApp({
      credential: cert(serviceAccount),
    });
  } else if (projectId && clientEmail && privateKey && !projectId.includes("placeholder")) {
    initializeApp({
      credential: cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    });
  } else if (projectId && !projectId.includes("placeholder")) {
    initializeApp({ projectId });
  } else {
    console.error("\n❌ Error: Firebase Admin credentials not found.");
    process.exit(1);
  }
}

const db = getFirestore();

// Discover all real client images in public/product-images
const imagesDir = path.resolve("public/product-images");
const rawFiles = fs.readdirSync(imagesDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

// Group by timestamp / outfit
const groups = {};
for (const file of rawFiles) {
  const match = file.match(/WhatsApp Image \d{4}-\d{2}-\d{2} at (\d{2}\.\d{2}\.\d{2})/);
  const key = match ? match[1] : file;
  if (!groups[key]) groups[key] = [];
  groups[key].push(file);
}

const DEFAULT_CAPTION = "Good quality / pure cotton / all sizes available";
const FLAT_PRICE = 1100;

const sortedGroupKeys = Object.keys(groups).sort();

const products = sortedGroupKeys.map((groupKey, index) => {
  const numStr = String(index + 1).padStart(2, "0");
  const fileList = groups[groupKey];

  // Sort files: primary image (without parentheses or with smallest index) first
  fileList.sort((a, b) => {
    const aHasParen = /\(\d+\)/.test(a);
    const bHasParen = /\(\d+\)/.test(b);
    if (!aHasParen && bHasParen) return -1;
    if (aHasParen && !bHasParen) return 1;
    return a.localeCompare(b);
  });

  // Ensure every product has exactly 3 images
  let finalFiles = [...fileList];
  if (finalFiles.length < 3) {
    const nextGroupKey = sortedGroupKeys[(index + 1) % sortedGroupKeys.length];
    const prevGroupKey = sortedGroupKeys[(index - 1 + sortedGroupKeys.length) % sortedGroupKeys.length];
    const extraCandidates = [...groups[nextGroupKey], ...groups[prevGroupKey], ...rawFiles];
    for (const candidate of extraCandidates) {
      if (!finalFiles.includes(candidate)) {
        finalFiles.push(candidate);
      }
      if (finalFiles.length >= 3) break;
    }
  }
  finalFiles = finalFiles.slice(0, 3);

  const images = finalFiles.map((file, imgIdx) => ({
    url: `/product-images/${encodeURIComponent(file)}`,
    order: imgIdx,
    alt: `Angel Clothing Pure Cotton Suit #${numStr} photo ${imgIdx + 1}`,
  }));

  return {
    id: `pure-cotton-suit-${numStr}`,
    name: `Pure Cotton Suit Set #${numStr}`,
    slug: `pure-cotton-suit-${numStr}`,
    price: FLAT_PRICE,
    compare_at_price: null,
    description: DEFAULT_CAPTION,
    category_id: null,
    category_name: null,
    category_slug: null,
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

const heroFirstImage = products[0]?.images[0]?.url || "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.27.jpeg";

const siteSettings = {
  id: "default",
  store_name: "Angel clothing store",
  whatsapp_number: "+91 80055 69950",
  hero_heading: "Exclusive Designer Collections",
  hero_subheading:
    "1 Dress @ ₹1,100 | Special Offer: Buy 2 at ₹1,799 & Get 1 Free! Good quality fabric, fine embroidery, all sizes available.",
  hero_image_url: heroFirstImage,
  accent_color: "#8B5A2B",
  about_text:
    "Angel clothing store brings you everyday elegance. Special offer: 1 Dress @ ₹1,100, or Buy 2 @ ₹1,799 & Get 1 Free! Good quality fabric, comfortable fit, all sizes available. Discuss colors and sizes directly with us on WhatsApp.",
  instagram_url: "https://www.instagram.com/angel_woman_kids_store?vrfl=M2k0eGMwMjdjdjY2",
  address: "Baraf Khana, Plot No 27, Gurudwara Rd, Sadar Bazar, Civil Lines, Gurugram, Haryana 122001",
  updated_at: new Date().toISOString(),
};

async function seed() {
  console.log("🌱 Connecting to Firestore for Demo Fashion Store...\n");
  console.log(`📸 Found ${rawFiles.length} client images across ${products.length} outfits in public/product-images.`);

  // 1. Seed Site Settings
  console.log("⚙️  Seeding site_settings collection...");
  await db.collection("site_settings").doc("default").set(siteSettings, { merge: true });
  console.log("   ✓ site_settings/default created\n");

  // 2. Clear all previous products from Firestore
  console.log("🧹 Purging old products...");
  const oldProductsSnap = await db.collection("products").get();
  for (const doc of oldProductsSnap.docs) {
    await doc.ref.delete();
  }
  console.log(`   ✓ Removed ${oldProductsSnap.size} old product docs.\n`);

  // 3. Seed All 27 Real Products
  console.log(`👗 Seeding ${products.length} real products (all ₹99, pure cotton)...`);
  for (const prod of products) {
    await db.collection("products").doc(prod.id).set(prod);
    console.log(`   ✓ [₹${prod.price}] ${prod.name} (${prod.images.length} photos)`);
  }

  console.log(`\n🎉 Seeding complete! All ${products.length} real products populated successfully in Firestore.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("\n❌ Seed failed with error:", err);
  process.exit(1);
});

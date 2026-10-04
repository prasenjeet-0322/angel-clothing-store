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
const FLAT_PRICE = 550;

const products = Object.keys(groups).sort().map((groupKey, index) => {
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

const heroFirstImage = products[0]?.images[0]?.url || "/product-images/WhatsApp%20Image%202026-10-04%20at%2008.54.40.jpeg";

const siteSettings = {
  id: "default",
  store_name: "Sanvi Clothing Store",
  whatsapp_number: "917240302469",
  hero_heading: "Pure Cotton Collections at ₹550",
  hero_subheading:
    "Good quality / pure cotton / all sizes available. Discuss details and order directly on WhatsApp.",
  hero_image_url: heroFirstImage,
  accent_color: "#8B5A2B",
  about_text:
    "Sanvi Clothing Store brings you everyday elegance with our signature pure cotton collections at flat ₹550. Good quality fabric, comfortable fit, all sizes available. Discuss colors and sizes directly with us on WhatsApp.",
  instagram_url: "https://www.instagram.com/sanvi_cllothing_store?stkn=M2xrMWE3bXVvMWZm",
  address: "Chairman Kandasamy Nagar, No. 78A, 3rd St, Palayakadu, Tiruppur, Tamil Nadu 641601",
  updated_at: new Date().toISOString(),
};

async function seed() {
  console.log("🌱 Connecting to Firestore for Sanvi Clothing Store...\n");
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
  console.log(`👗 Seeding ${products.length} real products (all ₹550, pure cotton)...`);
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

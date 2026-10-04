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

const siteSettings = {
  id: "default",
  store_name: "Sanvi Clothing Store",
  whatsapp_number: "917240302469",
  hero_heading: "Pure Cotton Collections at ₹550",
  hero_subheading:
    "Good quality / pure cotton / all sizes available. Discuss details and order directly on WhatsApp.",
  hero_image_url:
    "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1600&auto=format&fit=crop",
  accent_color: "#8B5A2B",
  about_text:
    "Sanvi Clothing Store brings you everyday elegance with our signature pure cotton collections at flat ₹550. Good quality fabric, comfortable fit, all sizes available. Discuss colors and sizes directly with us on WhatsApp.",
  instagram_url: "https://instagram.com/sanviclothing",
  address: "Plot 42, Heritage Avenue, Jubilee Hills, Hyderabad",
  updated_at: new Date().toISOString(),
};

const DEFAULT_CAPTION = "Good quality / pure cotton / all sizes available";
const FLAT_PRICE = 550;

const products = [
  {
    id: "pure-cotton-floral-suit-set-1",
    name: "Pure Cotton Floral Suit Set",
    slug: "pure-cotton-floral-suit-set-1",
    price: FLAT_PRICE,
    compare_at_price: null,
    description: DEFAULT_CAPTION,
    category_id: null,
    category_name: null,
    category_slug: null,
    sizes: ["All sizes available"],
    colors: ["Discussed on WhatsApp"],
    in_stock: true,
    is_featured: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      {
        url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Pure cotton suit set front view",
      },
      {
        url: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop",
        order: 1,
        alt: "Pure cotton fabric detail",
      },
    ],
  },
  {
    id: "pure-cotton-daily-wear-kurti-2",
    name: "Pure Cotton Daily Wear Kurti",
    slug: "pure-cotton-daily-wear-kurti-2",
    price: FLAT_PRICE,
    compare_at_price: null,
    description: DEFAULT_CAPTION,
    category_id: null,
    category_name: null,
    category_slug: null,
    sizes: ["All sizes available"],
    colors: ["Discussed on WhatsApp"],
    in_stock: true,
    is_featured: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      {
        url: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Pure cotton daily kurti",
      },
      {
        url: "https://images.unsplash.com/photo-1546804784-896d0dca3805?q=80&w=1200&auto=format&fit=crop",
        order: 1,
        alt: "Pure cotton stitch detail",
      },
    ],
  },
  {
    id: "pure-cotton-anarkali-suit-set-3",
    name: "Pure Cotton Anarkali Suit Set",
    slug: "pure-cotton-anarkali-suit-set-3",
    price: FLAT_PRICE,
    compare_at_price: null,
    description: DEFAULT_CAPTION,
    category_id: null,
    category_name: null,
    category_slug: null,
    sizes: ["All sizes available"],
    colors: ["Discussed on WhatsApp"],
    in_stock: true,
    is_featured: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      {
        url: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Pure cotton flared anarkali suit",
      },
      {
        url: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=1200&auto=format&fit=crop",
        order: 1,
        alt: "Pure cotton border close-up",
      },
    ],
  },
  {
    id: "pure-cotton-block-print-kurti-4",
    name: "Pure Cotton Block Print Kurti",
    slug: "pure-cotton-block-print-kurti-4",
    price: FLAT_PRICE,
    compare_at_price: null,
    description: DEFAULT_CAPTION,
    category_id: null,
    category_name: null,
    category_slug: null,
    sizes: ["All sizes available"],
    colors: ["Discussed on WhatsApp"],
    in_stock: true,
    is_featured: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      {
        url: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Pure cotton green silhouette",
      },
    ],
  },
  {
    id: "pure-cotton-embroidered-suit-5",
    name: "Pure Cotton Embroidered Suit Set",
    slug: "pure-cotton-embroidered-suit-5",
    price: FLAT_PRICE,
    compare_at_price: null,
    description: DEFAULT_CAPTION,
    category_id: null,
    category_name: null,
    category_slug: null,
    sizes: ["All sizes available"],
    colors: ["Discussed on WhatsApp"],
    in_stock: true,
    is_featured: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      {
        url: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Ivory pure cotton kurti",
      },
    ],
  },
  {
    id: "pure-cotton-casual-kurta-set-6",
    name: "Pure Cotton Casual Kurta Set",
    slug: "pure-cotton-casual-kurta-set-6",
    price: FLAT_PRICE,
    compare_at_price: null,
    description: DEFAULT_CAPTION,
    category_id: null,
    category_name: null,
    category_slug: null,
    sizes: ["All sizes available"],
    colors: ["Discussed on WhatsApp"],
    in_stock: true,
    is_featured: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      {
        url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Pure cotton casual set",
      },
      {
        url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
        order: 1,
        alt: "Pure cotton weave detail",
      },
    ],
  },
  {
    id: "pure-cotton-straight-fit-kurti-7",
    name: "Pure Cotton Straight Fit Kurti",
    slug: "pure-cotton-straight-fit-kurti-7",
    price: FLAT_PRICE,
    compare_at_price: null,
    description: DEFAULT_CAPTION,
    category_id: null,
    category_name: null,
    category_slug: null,
    sizes: ["All sizes available"],
    colors: ["Discussed on WhatsApp"],
    in_stock: false, // demonstrates Sold Out
    is_featured: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      {
        url: "https://images.unsplash.com/photo-1610030469668-9653db3c64c7?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Pure cotton pink kurti",
      },
    ],
  },
  {
    id: "pure-cotton-designer-kurti-set-8",
    name: "Pure Cotton Designer Kurti Set",
    slug: "pure-cotton-designer-kurti-set-8",
    price: FLAT_PRICE,
    compare_at_price: null,
    description: DEFAULT_CAPTION,
    category_id: null,
    category_name: null,
    category_slug: null,
    sizes: ["All sizes available"],
    colors: ["Discussed on WhatsApp"],
    in_stock: true,
    is_featured: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    images: [
      {
        url: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop",
        order: 0,
        alt: "Pure cotton designer set",
      },
      {
        url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
        order: 1,
        alt: "Pure cotton back detail",
      },
    ],
  },
];

async function seed() {
  console.log("🌱 Connecting to Firestore for Sanvi Clothing Store...\n");

  // 1. Seed Site Settings
  console.log("⚙️  Seeding site_settings collection...");
  await db.collection("site_settings").doc("default").set(siteSettings, { merge: true });
  console.log("   ✓ site_settings/default created\n");

  // 2. Clear old high-priced products if present
  console.log("🧹 Purging old products...");
  const oldProductsSnap = await db.collection("products").get();
  for (const doc of oldProductsSnap.docs) {
    await doc.ref.delete();
  }
  console.log(`   ✓ Removed ${oldProductsSnap.size} old product docs.\n`);

  // 3. Seed New ₹550 Pure Cotton Products
  console.log("👗 Seeding products collection (All ₹550, pure cotton)...");
  for (const prod of products) {
    await db.collection("products").doc(prod.id).set(prod);
    console.log(`   ✓ Product: ${prod.name} [₹${prod.price}] - "${prod.description}"`);
  }

  console.log("\n🎉 Seeding complete! All products updated to ₹550 and caption set to 'Good quality / pure cotton / all sizes available'.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("\n❌ Seed failed with error:", err);
  process.exit(1);
});

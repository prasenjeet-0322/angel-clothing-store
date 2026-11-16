import { Category, Product, SiteSettings, ProductFormData, Order, OrderStatus, OrderFormData } from "@/types/database";
import { initialCategories, initialProducts, initialSiteSettings } from "./mock-data";
import { adminDb, isFirebaseAdminConfigured } from "./firebase/admin";
import type { QueryDocumentSnapshot, Query } from "firebase-admin/firestore";

// In-memory fallback state for testing when Firebase credentials are not yet entered
let localProducts: Product[] = [...initialProducts];
let localCategories: Category[] = [...initialCategories];
let localSettings: SiteSettings = { ...initialSiteSettings };
let localOrders: Order[] = [];

/* ==============================================================================
   CATEGORIES
   ============================================================================== */

export async function getCategories(): Promise<Category[]> {
  if (isFirebaseAdminConfigured()) {
    try {
      const snapshot = await adminDb
        .collection("categories")
        .orderBy("display_order", "asc")
        .get();

      if (!snapshot.empty) {
        return snapshot.docs.map((doc: QueryDocumentSnapshot) => ({
          id: doc.id,
          ...doc.data(),
        })) as Category[];
      }
    } catch (err) {
      console.warn("Firestore getCategories fallback to memory:", err);
    }
  }
  return localCategories;
}

export async function createCategory(name: string, imageUrl?: string): Promise<Category> {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
  const newCatData: Omit<Category, "id"> = {
    name,
    slug,
    image_url: imageUrl || null,
    display_order: localCategories.length + 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  if (isFirebaseAdminConfigured()) {
    try {
      const docRef = await adminDb.collection("categories").add(newCatData);
      return { id: docRef.id, ...newCatData };
    } catch (err) {
      console.warn("Firestore createCategory fallback to memory:", err);
    }
  }

  const newCat: Category = {
    id: `c_${Date.now()}`,
    ...newCatData,
  };
  localCategories.push(newCat);
  return newCat;
}

export async function updateCategory(id: string, name: string, imageUrl?: string): Promise<Category> {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
  const updateData: Partial<Category> = {
    name,
    slug,
    updated_at: new Date().toISOString(),
  };
  if (imageUrl !== undefined) {
    updateData.image_url = imageUrl;
  }

  if (isFirebaseAdminConfigured()) {
    try {
      await adminDb.collection("categories").doc(id).set(updateData, { merge: true });
      const updatedDoc = await adminDb.collection("categories").doc(id).get();
      return { id: updatedDoc.id, ...updatedDoc.data() } as Category;
    } catch (err) {
      console.warn("Firestore updateCategory fallback to memory:", err);
    }
  }

  const idx = localCategories.findIndex((c) => c.id === id);
  if (idx !== -1) {
    localCategories[idx] = {
      ...localCategories[idx],
      ...updateData,
    };
    return localCategories[idx];
  }
  throw new Error("Category not found");
}

export async function deleteCategory(id: string): Promise<void> {
  if (isFirebaseAdminConfigured()) {
    try {
      await adminDb.collection("categories").doc(id).delete();
      return;
    } catch (err) {
      console.warn("Firestore deleteCategory fallback to memory:", err);
    }
  }
  localCategories = localCategories.filter((c) => c.id !== id);
}

/* ==============================================================================
   PRODUCTS
   ============================================================================== */

export async function getProducts(options?: {
  categoryId?: string;
  categorySlug?: string;
  featuredOnly?: boolean;
  activeOnly?: boolean;
  searchQuery?: string;
  sort?: "newest" | "price_asc" | "price_desc";
}): Promise<Product[]> {
  const activeOnly = options?.activeOnly !== undefined ? options.activeOnly : true;

  if (isFirebaseAdminConfigured()) {
    try {
      let query: Query = adminDb.collection("products");

      if (activeOnly) {
        query = query.where("is_active", "==", true);
      }
      if (options?.featuredOnly) {
        query = query.where("is_featured", "==", true);
      }
      if (options?.categoryId) {
        query = query.where("category_id", "==", options.categoryId);
      }
      if (options?.categorySlug) {
        query = query.where("category_slug", "==", options.categorySlug);
      }

      const snapshot = await query.get();
      if (!snapshot.empty) {
        let products = snapshot.docs.map((doc: QueryDocumentSnapshot) => ({
          id: doc.id,
          ...doc.data(),
        })) as Product[];

        // Check if Firestore contains old legacy products from the previous store or missing catalog dresses
        const hasLegacyProducts = products.some(
          (p) =>
            p.id.startsWith("pure-cotton-") ||
            p.name.includes("Pure Cotton Collection") ||
            p.name.includes("Pure Cotton Suit")
        );
        const hasAngelProducts = products.some((p) => p.id.startsWith("angel-"));
        const isMissingInitialProducts = initialProducts.some(
          (ip) => !products.some((p) => p.id === ip.id)
        );

        if (hasLegacyProducts || !hasAngelProducts || isMissingInitialProducts) {
          console.log("Detected outdated or incomplete Firestore products. Auto-syncing authentic Angel products...");
          try {
            // Delete legacy products from Firestore if any
            if (hasLegacyProducts) {
              for (const doc of snapshot.docs) {
                const data = doc.data();
                if (
                  doc.id.startsWith("pure-cotton-") ||
                  (data.name && (data.name.includes("Pure Cotton Collection") || data.name.includes("Pure Cotton Suit")))
                ) {
                  await doc.ref.delete();
                }
              }
            }
            // Seed / update initial products to Firestore
            for (const p of initialProducts) {
              await adminDb.collection("products").doc(p.id).set(p, { merge: true });
            }
            const freshSnapshot = await query.get();
            products = freshSnapshot.docs.map((doc: QueryDocumentSnapshot) => ({
              id: doc.id,
              ...doc.data(),
            })) as Product[];
          } catch (migrateErr) {
            console.warn("Firestore auto-migrate fallback to initialProducts:", migrateErr);
            products = [...initialProducts];
          }
        }

        // In-memory text search if provided
        if (options?.searchQuery) {
          const q = options.searchQuery.toLowerCase();
          products = products.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              (p.description && p.description.toLowerCase().includes(q))
          );
        }

        // Sorting
        if (options?.sort === "price_asc") {
          products.sort((a, b) => a.price - b.price);
        } else if (options?.sort === "price_desc") {
          products.sort((a, b) => b.price - a.price);
        } else {
          products.sort(
            (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
        }

        return products;
      }
    } catch (err) {
      console.warn("Firestore getProducts fallback to memory:", err);
    }
  }

  // Fallback memory filtering
  let results = [...localProducts];

  if (activeOnly) {
    results = results.filter((p) => p.is_active);
  }
  if (options?.featuredOnly) {
    results = results.filter((p) => p.is_featured);
  }
  if (options?.categoryId) {
    results = results.filter((p) => p.category_id === options.categoryId);
  }
  if (options?.categorySlug) {
    results = results.filter((p) => p.category_slug === options.categorySlug);
  }
  if (options?.searchQuery) {
    const q = options.searchQuery.toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
    );
  }

  if (options?.sort === "price_asc") {
    results.sort((a, b) => a.price - b.price);
  } else if (options?.sort === "price_desc") {
    results.sort((a, b) => b.price - a.price);
  } else {
    results.sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  return results;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (isFirebaseAdminConfigured()) {
    try {
      const snapshot = await adminDb
        .collection("products")
        .where("slug", "==", slug)
        .limit(1)
        .get();

      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        return { id: doc.id, ...doc.data() } as Product;
      }
    } catch (err) {
      console.warn("Firestore getProductBySlug fallback to memory:", err);
    }
  }

  const p = localProducts.find((item) => item.slug === slug);
  return p || null;
}

export async function getProductById(id: string): Promise<Product | null> {
  if (isFirebaseAdminConfigured()) {
    try {
      const doc = await adminDb.collection("products").doc(id).get();
      if (doc.exists) {
        return { id: doc.id, ...doc.data() } as Product;
      }
    } catch (err) {
      console.warn("Firestore getProductById fallback to memory:", err);
    }
  }

  const p = localProducts.find((item) => item.id === id);
  return p || null;
}

export async function saveProduct(data: ProductFormData, existingId?: string): Promise<Product> {
  // Find category info to embed
  const categories = await getCategories();
  const category = categories.find((c) => c.id === data.category_id);

  const productPayload = {
    name: data.name,
    slug: data.slug,
    price: data.price,
    compare_at_price: data.compare_at_price || null,
    description: data.description || null,
    category_id: data.category_id || null,
    category_name: category ? category.name : null,
    category_slug: category ? category.slug : null,
    sizes: data.sizes || [],
    colors: data.colors || [],
    in_stock: data.in_stock,
    is_featured: data.is_featured,
    is_active: data.is_active,
    images: data.images || [],
    updated_at: new Date().toISOString(),
  };

  if (isFirebaseAdminConfigured()) {
    try {
      if (existingId) {
        await adminDb.collection("products").doc(existingId).set(productPayload, { merge: true });
        const updated = await adminDb.collection("products").doc(existingId).get();
        return { id: updated.id, ...updated.data() } as Product;
      } else {
        const docRef = await adminDb.collection("products").add({
          ...productPayload,
          created_at: new Date().toISOString(),
        });
        const created = await docRef.get();
        return { id: created.id, ...created.data() } as Product;
      }
    } catch (err) {
      console.warn("Firestore saveProduct fallback to memory:", err);
    }
  }

  // Memory fallback
  const productId = existingId || `p_${Date.now()}`;
  const newProduct: Product = {
    id: productId,
    ...productPayload,
    created_at: new Date().toISOString(),
  };

  const existingIdx = localProducts.findIndex((p) => p.id === productId);
  if (existingIdx !== -1) {
    localProducts[existingIdx] = {
      ...localProducts[existingIdx],
      ...newProduct,
      created_at: localProducts[existingIdx].created_at,
    };
    return localProducts[existingIdx];
  } else {
    localProducts.unshift(newProduct);
    return newProduct;
  }
}

export async function deleteProduct(id: string): Promise<void> {
  if (isFirebaseAdminConfigured()) {
    try {
      await adminDb.collection("products").doc(id).delete();
      return;
    } catch (err) {
      console.warn("Firestore deleteProduct fallback to memory:", err);
    }
  }
  localProducts = localProducts.filter((p) => p.id !== id);
}

export async function toggleProductActive(id: string, is_active: boolean): Promise<void> {
  if (isFirebaseAdminConfigured()) {
    try {
      await adminDb.collection("products").doc(id).update({
        is_active,
        updated_at: new Date().toISOString(),
      });
      return;
    } catch (err) {
      console.warn("Firestore toggleProductActive fallback to memory:", err);
    }
  }
  const p = localProducts.find((item) => item.id === id);
  if (p) p.is_active = is_active;
}

export async function toggleProductStock(id: string, in_stock: boolean): Promise<void> {
  if (isFirebaseAdminConfigured()) {
    try {
      await adminDb.collection("products").doc(id).update({
        in_stock,
        updated_at: new Date().toISOString(),
      });
      return;
    } catch (err) {
      console.warn("Firestore toggleProductStock fallback to memory:", err);
    }
  }
  const p = localProducts.find((item) => item.id === id);
  if (p) p.in_stock = in_stock;
}

/* ==============================================================================
   SITE SETTINGS
   ============================================================================== */

export async function getSiteSettings(): Promise<SiteSettings> {
  if (isFirebaseAdminConfigured()) {
    try {
      const doc = await adminDb.collection("site_settings").doc("default").get();
      if (doc.exists) {
        const data = doc.data() as SiteSettings;
        if (!data.store_name || data.store_name !== "Angel clothing store") {
          console.log("Detected outdated site settings in Firestore. Auto-updating to Angel clothing store...");
          try {
            await adminDb.collection("site_settings").doc("default").set(initialSiteSettings);
          } catch (e) {
            console.warn("Could not write initialSiteSettings to Firestore:", e);
          }
          return { ...initialSiteSettings };
        }
        return { ...data, id: "default" };
      } else {
        try {
          await adminDb.collection("site_settings").doc("default").set(initialSiteSettings);
        } catch (e) {
          console.warn("Could not initialize site_settings in Firestore:", e);
        }
        return { ...initialSiteSettings };
      }
    } catch (err) {
      console.warn("Firestore getSiteSettings fallback to memory:", err);
    }
  }
  return localSettings;
}

export async function updateSiteSettings(settings: Partial<SiteSettings>): Promise<SiteSettings> {
  const updateData = {
    ...settings,
    updated_at: new Date().toISOString(),
  };

  if (isFirebaseAdminConfigured()) {
    try {
      await adminDb.collection("site_settings").doc("default").set(updateData, { merge: true });
      const updated = await adminDb.collection("site_settings").doc("default").get();
      return { id: "default", ...updated.data() } as SiteSettings;
    } catch (err) {
      console.warn("Firestore updateSiteSettings fallback to memory:", err);
    }
  }

  localSettings = {
    ...localSettings,
    ...updateData,
  };
  return localSettings;
}

/* ==============================================================================
   ORDERS & PAYMENT SCREENSHOTS
   ============================================================================== */

export async function getOrders(): Promise<Order[]> {
  if (isFirebaseAdminConfigured()) {
    try {
      const snapshot = await adminDb
        .collection("orders")
        .orderBy("created_at", "desc")
        .get();

      if (!snapshot.empty) {
        return snapshot.docs.map((doc: QueryDocumentSnapshot) => ({
          id: doc.id,
          ...doc.data(),
        })) as Order[];
      }
      return [];
    } catch (err) {
      console.warn("Firestore getOrders fallback to memory:", err);
    }
  }
  return [...localOrders].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function getOrderById(id: string): Promise<Order | null> {
  if (isFirebaseAdminConfigured()) {
    try {
      const doc = await adminDb.collection("orders").doc(id).get();
      if (doc.exists) {
        return { id: doc.id, ...doc.data() } as Order;
      }
    } catch (err) {
      console.warn("Firestore getOrderById fallback to memory:", err);
    }
  }
  const order = localOrders.find((o) => o.id === id);
  return order || null;
}

export async function createOrder(data: OrderFormData): Promise<Order> {
  const randSuffix = Math.floor(1000 + Math.random() * 9000);
  const orderId = `ORD-${randSuffix}`;
  const now = new Date().toISOString();

  const newOrder: Order = {
    ...data,
    id: orderId,
    status: data.status || "pending_verification",
    payment_method: "UPI_QR",
    created_at: now,
    updated_at: now,
  };

  if (isFirebaseAdminConfigured()) {
    try {
      await adminDb.collection("orders").doc(orderId).set(newOrder);
      return newOrder;
    } catch (err) {
      console.warn("Firestore createOrder fallback to memory:", err);
    }
  }

  localOrders.unshift(newOrder);
  return newOrder;
}

export async function updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
  const now = new Date().toISOString();

  if (isFirebaseAdminConfigured()) {
    try {
      await adminDb.collection("orders").doc(id).update({
        status,
        updated_at: now,
      });
      const updated = await adminDb.collection("orders").doc(id).get();
      return { id: updated.id, ...updated.data() } as Order;
    } catch (err) {
      console.warn("Firestore updateOrderStatus fallback to memory:", err);
    }
  }

  const idx = localOrders.findIndex((o) => o.id === id);
  if (idx !== -1) {
    localOrders[idx] = {
      ...localOrders[idx],
      status,
      updated_at: now,
    };
    return localOrders[idx];
  }
  throw new Error("Order not found");
}

export async function deleteOrder(id: string): Promise<void> {
  if (isFirebaseAdminConfigured()) {
    try {
      await adminDb.collection("orders").doc(id).delete();
      return;
    } catch (err) {
      console.warn("Firestore deleteOrder fallback to memory:", err);
    }
  }
  localOrders = localOrders.filter((o) => o.id !== id);
}

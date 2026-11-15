import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isFirebaseAdminConfigured, adminDb } from "@/lib/firebase/admin";
import { initialProducts, initialSiteSettings } from "@/lib/mock-data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    let firestoreUpdated = false;
    let deletedCount = 0;
    let seededCount = 0;

    if (isFirebaseAdminConfigured()) {
      // 1. Force update site_settings/default
      await adminDb.collection("site_settings").doc("default").set(initialSiteSettings);

      // 2. Clear old products from Firestore
      const snap = await adminDb.collection("products").get();
      deletedCount = snap.size;
      for (const doc of snap.docs) {
        await doc.ref.delete();
      }

      // 3. Seed new authentic Angel products
      for (const prod of initialProducts) {
        await adminDb.collection("products").doc(prod.id).set(prod);
        seededCount++;
      }

      firestoreUpdated = true;
    }

    // 4. Force revalidate all key store pages
    try {
      revalidatePath("/");
      revalidatePath("/shop");
      for (const p of initialProducts) {
        revalidatePath(`/product/${p.slug}`);
      }
    } catch (e) {
      console.warn("Revalidation notice:", e);
    }

    return NextResponse.json({
      success: true,
      store: initialSiteSettings.store_name,
      firestoreUpdated,
      deletedOldProductsCount: deletedCount,
      seededNewProductsCount: seededCount,
      products: initialProducts.map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        imagesCount: p.images.length,
      })),
      message: "Store successfully synchronized! The latest images and products are now live.",
    });
  } catch (error: any) {
    console.error("Sync API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to sync",
      },
      { status: 500 }
    );
  }
}


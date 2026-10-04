import type { App } from "firebase-admin/app";
import type { Auth } from "firebase-admin/auth";
import type { Firestore } from "firebase-admin/firestore";

const projectId =
  process.env.FIREBASE_ADMIN_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
let privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY;

if (privateKey) {
  privateKey = privateKey.replace(/\\n/g, "\n");
}

export function isFirebaseAdminConfigured(): boolean {
  return Boolean(
    projectId &&
      clientEmail &&
      privateKey &&
      !projectId.includes("placeholder") &&
      !clientEmail.includes("placeholder")
  );
}

let cachedApp: App | null = null;
let cachedAuth: Auth | null = null;
let cachedDb: Firestore | null = null;

export function getFirebaseAdminApp(): App | null {
  if (cachedApp) return cachedApp;

  if (!isFirebaseAdminConfigured()) {
    return null;
  }

  try {
    const { initializeApp, getApps, cert } = require("firebase-admin/app");
    const existingApps = getApps();
    if (existingApps.length > 0) {
      cachedApp = existingApps[0]!;
      return cachedApp;
    }

    cachedApp = initializeApp({
      credential: cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    });
    return cachedApp;
  } catch (e) {
    console.warn("Failed to initialize Firebase Admin with credentials:", e);
    return null;
  }
}

export function getAdminAuth(): Auth | null {
  if (cachedAuth) return cachedAuth;
  const app = getFirebaseAdminApp();
  if (!app) return null;
  try {
    const { getAuth } = require("firebase-admin/auth");
    cachedAuth = getAuth(app);
    return cachedAuth;
  } catch {
    return null;
  }
}

export function getAdminDb(): Firestore | null {
  if (cachedDb) return cachedDb;
  const app = getFirebaseAdminApp();
  if (!app) return null;
  try {
    const { getFirestore } = require("firebase-admin/firestore");
    cachedDb = getFirestore(app);
    return cachedDb;
  } catch {
    return null;
  }
}

// Proxies for backwards compatibility without crashing at module load time
export const adminApp = new Proxy({} as App, {
  get(_, prop) {
    const app = getFirebaseAdminApp();
    return app ? (app as any)[prop] : undefined;
  },
});

export const adminAuth = new Proxy({} as Auth, {
  get(_, prop) {
    const auth = getAdminAuth();
    return auth ? (auth as any)[prop] : undefined;
  },
});

export const adminDb = new Proxy({} as Firestore, {
  get(_, prop) {
    const db = getAdminDb();
    if (db) {
      const val = (db as any)[prop];
      if (typeof val === "function") {
        return val.bind(db);
      }
      return val;
    }
    // Safe fallback stub so calling .collection() never throws TypeError
    return () => ({
      doc: () => ({
        get: async () => ({ exists: false, data: () => null }),
        set: async () => ({}),
        update: async () => ({}),
        delete: async () => ({}),
      }),
      collection: () => ({
        get: async () => ({ empty: true, docs: [] }),
      }),
      where: function () {
        return this;
      },
      orderBy: function () {
        return this;
      },
      limit: function () {
        return this;
      },
      get: async () => ({ empty: true, docs: [] }),
      add: async () => ({
        id: `p_${Date.now()}`,
        get: async () => ({ id: `p_${Date.now()}`, data: () => ({}) }),
      }),
    });
  },
});

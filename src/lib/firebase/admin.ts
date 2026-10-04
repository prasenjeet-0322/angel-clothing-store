import { initializeApp, getApps, cert, App } from "firebase-admin/app";
import { getAuth, Auth } from "firebase-admin/auth";
import { getFirestore, Firestore } from "firebase-admin/firestore";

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

  const existingApps = getApps();
  if (existingApps.length > 0) {
    cachedApp = existingApps[0]!;
    return cachedApp;
  }

  if (isFirebaseAdminConfigured()) {
    try {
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
    }
  }

  if (projectId && !projectId.includes("placeholder")) {
    try {
      cachedApp = initializeApp({ projectId });
      return cachedApp;
    } catch (e) {
      console.warn("Failed to initialize Firebase Admin with projectId:", e);
    }
  }

  return null;
}

export function getAdminAuth(): Auth | null {
  if (cachedAuth) return cachedAuth;
  const app = getFirebaseAdminApp();
  if (!app) return null;
  try {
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
    return db ? (db as any)[prop] : undefined;
  },
});

# SANVI CLOTHING STORE

A premium, editorial catalog website for **Sanvi Clothing Store** built with **Next.js (App Router, TypeScript)**, **Tailwind CSS**, **Firebase (Firestore + Authentication)**, and **Cloudinary / Firebase Storage**, designed for seamless deployment on **Vercel**.

There is **NO cart** and **NO online payment**. Customers browse products, select size and color options, and tap **"Order on WhatsApp"** to open a pre-filled, formatted order message sent directly to the boutique.

---

## 🌟 Key Features

### 🛍️ Customer Experience
- **Editorial Homepage**: Luxury hero banner, trust pillars, curated showcase of creations, and brand story.
- **Shop Catalog (`/shop`)**: Complete product catalog with real-time text search and sort (Newest, Price: Low to High, Price: High to Low, Availability).
- **Product Detail Page (`/product/[slug]`)**:
  - Multi-image gallery with mobile swipe support and thumbnail rail.
  - Interactive Size & Color selector (validates selection before ordering).
  - Quantity selector with dynamic total price computation.
  - **"Order on WhatsApp" Primary Button**: Automatically opens WhatsApp with the required template:
    ```
    Hi Sanvi Clothing Store, I'd like to order:
    Product: {name}
    Size: {size}
    Color: {color}
    Qty: {qty}
    Price: ₹{price}
    Link: {product page URL}
    ```
  - **Sold Out Handling**: Products out of stock display a "Sold Out" badge and disabled order button.
  - **Floating WhatsApp Button**: Persistent on all customer pages for general boutique inquiries.
  - **Rich Open Graph Metadata**: Product links shared on WhatsApp automatically display high-resolution thumbnail cards with title and description.

### 🛡️ Admin Management Portal (`/admin`)
- **Master Password Authentication**: Fast single-field login using master password: `sanvistore550`.
- **Protected Routes**: Middleware verifies authentication cookies and blocks unauthorized access.
- **Photos-First Product Upload**:
  - Drag & drop or select multiple photos with instant client-side canvas compression.
  - Automatic reordering, cover photo designation, and thumbnail previews.
  - Title, auto-generated URL slug, price, optional compare-at strike-through price, description, sizes, and colors.
- **Catalog Dashboard**:
  - Instant toggle for **In Stock / Sold Out**.
  - Instant toggle for **Active / Hidden from store**.
  - Edit & permanent delete with confirmation modal dialogs.
- **Store Settings (`/admin/settings`)**:
  - Update WhatsApp order number, store name, hero headline, hero background image, accent color, and address dynamically without touching code.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 16 (App Router, Turbopack, Server & Client Components)
- **Styling**: Tailwind CSS with Cormorant Garamond & Plus Jakarta Sans typography
- **Database**: Google Firebase Cloud Firestore
- **Authentication**: Firebase Admin SDK & Session Cookie protection
- **Media Upload**: HTML5 Canvas Client-side Compression + Cloudinary / Firebase Storage
- **Icons**: Lucide React

---

## 🚀 Local Development Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/prasenjeet-0322/Sanvi-clothing-store.git
   cd Sanvi-clothing-store
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Firebase client keys, Firebase Admin credentials, and store configuration:
   ```env
   # Firebase Client
   NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyCUOI9LMycoJNGtff3hFYrLpVjLEhnAQt8
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=sanvi-clothing-store.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=sanvi-clothing-store
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=sanvi-clothing-store.firebasestorage.app
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=582362038460
   NEXT_PUBLIC_FIREBASE_APP_ID=1:582362038460:web:d7fed51aa038acd93490b9

   # Firebase Admin (Service Account)
   FIREBASE_ADMIN_PROJECT_ID=sanvi-clothing-store
   FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk-fbsvc@sanvi-clothing-store.iam.gserviceaccount.com
   FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."

   # Cloudinary (Optional, for image uploads)
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret

   # Admin & Store Defaults
   ADMIN_PASSWORD="sanvistore550"
   NEXT_PUBLIC_STORE_NAME="Sanvi Clothing Store"
   NEXT_PUBLIC_WHATSAPP_NUMBER="917240302469"
   NEXT_PUBLIC_SITE_URL="http://localhost:3000"
   ```

4. **Seed the Firestore Database**:
   Populate Firestore with initial site settings and 8 sample luxury products:
   ```bash
   npm run seed
   ```

5. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) for the storefront or [http://localhost:3000/admin](http://localhost:3000/admin) for the admin portal.

---

## 🚢 Deploying to Vercel

1. Push your latest code to your GitHub repository:
   ```bash
   git push origin main
   ```

2. Go to [Vercel](https://vercel.com/) and click **Add New** ➔ **Project**.
3. Select your repository: `Sanvi-clothing-store`.
4. In the **Environment Variables** section, copy and paste the variables from your `.env.local`:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
   - `FIREBASE_ADMIN_PROJECT_ID`
   - `FIREBASE_ADMIN_CLIENT_EMAIL`
   - `FIREBASE_ADMIN_PRIVATE_KEY` *(make sure newlines are preserved or escaped with `\n`)*
   - `ADMIN_PASSWORD` (`sanvistore550`)
   - `NEXT_PUBLIC_STORE_NAME` (`Sanvi Clothing Store`)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` (`917240302469`)
   - `NEXT_PUBLIC_SITE_URL` *(set to your Vercel production URL, e.g. `https://sanvi-clothing-store.vercel.app`)*
   - `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` *(if using Cloudinary for image hosting)*
5. Click **Deploy**. Vercel will build and deploy your site in ~1 minute.

---

## 🔒 Firestore Security Rules

Publish the contents of [firestore.rules](./firestore.rules) in your Firebase Console (Build ➔ Firestore Database ➔ Rules):
```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{productId} {
      allow read: if resource == null || resource.data.is_active == true || request.auth != null;
      allow create, update, delete: if request.auth != null;
    }
    match /site_settings/{settingId} {
      allow read: if true;
      allow create, update, delete: if request.auth != null;
    }
    match /categories/{categoryId} {
      allow read: if true;
      allow create, update, delete: if request.auth != null;
    }
  }
}
```

---

## 📱 Admin Access Credentials

- **URL**: `/admin/login`
- **Master Password**: `sanvistore550`

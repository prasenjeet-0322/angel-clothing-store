import { storage } from "./firebase/client";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

/**
 * Compresses an image client-side using HTML5 Canvas before uploading
 */
export async function compressImage(
  file: File,
  maxWidth = 1600,
  maxHeight = 1600,
  quality = 0.85
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth || height > maxHeight) {
          if (width / height > maxWidth / maxHeight) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Unable to get canvas context"));
          return;
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error("Image compression failed"));
            }
          },
          "image/webp",
          quality
        );
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
}

/**
 * Uploads an image by compressing it and uploading to either:
 * 1. Cloudinary (via /api/upload) if configured
 * 2. Firebase Storage (if enabled in project)
 * 3. Fallback preview Data URL
 */
export async function uploadProductImage(file: File): Promise<string> {
  const compressedBlob = await compressImage(file, 1200, 1600, 0.8);
  const cleanName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
  const fileName = `${Date.now()}_${cleanName.replace(/\.[^/.]+$/, "")}.webp`;

  // 1. Try server-side /api/upload (Cloudinary or Catbox permanent hosting)
  try {
    const formData = new FormData();
    formData.append("file", compressedBlob, fileName);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (response.ok) {
      const data = await response.json();
      if (data.url) {
        return data.url;
      }
    }
  } catch (err) {
    console.warn("Server upload skipped or failed, trying fallback:", err);
  }

  // 2. Try Firebase Storage with a strict 3-second timeout so it never hangs
  if (storage) {
    try {
      const storageRef = ref(storage, `products/${fileName}`);
      const uploadPromise = uploadBytes(storageRef, compressedBlob, {
        contentType: "image/webp",
      }).then((snapshot) => getDownloadURL(snapshot.ref));

      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Firebase Storage timed out")), 3000)
      );

      const downloadUrl = await Promise.race([uploadPromise, timeoutPromise]);
      if (downloadUrl) return downloadUrl;
    } catch (firebaseErr: any) {
      console.warn("Firebase Storage skipped or timed out:", firebaseErr?.message);
    }
  }

  // 3. Fallback to client-side compressed Data URL for instant display
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.readAsDataURL(compressedBlob);
  });
}

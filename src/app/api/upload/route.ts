import { NextRequest, NextResponse } from "next/server";
import cloudinary, { isCloudinaryConfigured } from "@/lib/cloudinary";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const mimeType = file.type || "image/webp";

    // 1. Upload to Cloudinary if user configured credentials
    if (isCloudinaryConfigured()) {
      try {
        const uploadResult = await new Promise<any>((resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            {
              folder: "sanvi-clothing-store/products",
              resource_type: "image",
              transformation: [{ quality: "auto", fetch_format: "auto" }],
            },
            (error, result) => {
              if (error) {
                reject(error);
              } else {
                resolve(result);
              }
            }
          );

          uploadStream.end(buffer);
        });

        return NextResponse.json({
          url: uploadResult.secure_url,
          public_id: uploadResult.public_id,
        });
      } catch (cloudinaryErr) {
        console.warn("Cloudinary upload failed, falling back to Catbox:", cloudinaryErr);
      }
    }

    // 2. Upload to Catbox permanent image hosting (free, no credentials required)
    try {
      const catboxForm = new FormData();
      catboxForm.append("reqtype", "fileupload");
      const ext = mimeType.includes("jpeg") || mimeType.includes("jpg") ? "jpg" : "webp";
      const blob = new Blob([buffer], { type: mimeType });
      catboxForm.append("fileToUpload", blob, `product_${Date.now()}.${ext}`);

      const catboxRes = await fetch("https://catbox.moe/user/api.php", {
        method: "POST",
        body: catboxForm,
        headers: {
          "User-Agent": "SanviClothingStore/1.0",
        },
      });

      if (catboxRes.ok) {
        const catboxUrl = (await catboxRes.text()).trim();
        if (catboxUrl.startsWith("http")) {
          return NextResponse.json({
            url: catboxUrl,
            public_id: `catbox_${Date.now()}`,
          });
        }
      }
    } catch (catboxErr) {
      console.warn("Catbox upload failed, falling back to Data URL:", catboxErr);
    }

    // 3. Fallback to Data URL
    const base64 = buffer.toString("base64");
    const dataUrl = `data:${mimeType};base64,${base64}`;
    return NextResponse.json({
      url: dataUrl,
      public_id: `data_${Date.now()}`,
    });
  } catch (error: any) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to upload image" },
      { status: 500 }
    );
  }
}


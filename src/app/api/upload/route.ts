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

    if (!isCloudinaryConfigured()) {
      // Fallback for local testing if Cloudinary credentials are not set
      const base64 = buffer.toString("base64");
      const mimeType = file.type || "image/webp";
      const dataUrl = `data:${mimeType};base64,${base64}`;
      return NextResponse.json({
        url: dataUrl,
        public_id: `demo_${Date.now()}`,
        warning: "Cloudinary not configured. Returned temporary data URL.",
      });
    }

    // Upload to Cloudinary using server-side credentials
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
  } catch (error: any) {
    console.error("Cloudinary upload error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to upload image" },
      { status: 500 }
    );
  }
}

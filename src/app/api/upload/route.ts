import { NextRequest, NextResponse } from "next/server";

const IMGBB_UPLOAD_URL = "https://api.imgbb.com/1/upload";

// Upload an image to ImgBB.
// This runs on the server, so the ImgBB API key never reaches the browser.
export async function POST(request: NextRequest) {
  const apiKey =
    process.env.IMGBB_API_KEY || process.env.NEXT_PUBLIC_IMGBB_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { message: "ImgBB API key is not set in .env." },
      { status: 500 },
    );
  }

  const body = await request.json().catch(() => null);
  const image = body?.image;

  if (typeof image !== "string" || !image) {
    return NextResponse.json(
      { message: "Please choose an image to upload." },
      { status: 400 },
    );
  }

  // ImgBB wants only the base64 part, without "data:image/png;base64,".
  const base64 = image.includes(",") ? image.split(",")[1] : image;

  try {
    // ImgBB expects the key in the URL query string.
    const response = await fetch(
      `${IMGBB_UPLOAD_URL}?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        body: new URLSearchParams({ image: base64 }),
      },
    );

    const data = await response.json().catch(() => null);
    const url = data?.data?.url;

    if (!response.ok || !url) {
      return NextResponse.json(
        {
          message:
            data?.error?.message || "Image upload failed. Please try again.",
        },
        { status: 400 },
      );
    }

    return NextResponse.json({ success: true, url });
  } catch {
    return NextResponse.json(
      { message: "Could not connect to ImgBB. Please try again." },
      { status: 503 },
    );
  }
}

import { NextRequest, NextResponse } from "next/server";

// ImgBB upload endpoint. The API key stays on the server.
const IMGBB_UPLOAD_URL = "https://api.imgbb.com/1/upload";

export async function POST(request: NextRequest) {
  const apiKey = process.env.IMGBB_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { message: "ImgBB API key is missing. Add IMGBB_API_KEY to .env." },
      { status: 500 },
    );
  }

  // The browser sends: { image: "data:image/png;base64,...." }
  const body = await request.json().catch(() => null);
  const image = body?.image;

  if (typeof image !== "string" || !image) {
    return NextResponse.json(
      { message: "Please choose an image to upload." },
      { status: 400 },
    );
  }

  // ImgBB needs only the base64 text, without the "data:image/png;base64," part.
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

    if (!response.ok || !data?.data?.url) {
      return NextResponse.json(
        {
          message:
            data?.error?.message || "Image upload failed. Please try again.",
        },
        { status: 400 },
      );
    }

    // Send only the public image URL back to the browser.
    return NextResponse.json({ success: true, url: data.data.url });
  } catch {
    return NextResponse.json(
      { message: "Could not connect to ImgBB. Please try again." },
      { status: 503 },
    );
  }
}

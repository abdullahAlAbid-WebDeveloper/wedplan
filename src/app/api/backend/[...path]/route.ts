import { NextRequest, NextResponse } from "next/server";
import { SignJWT } from "jose";

import { auth } from "@/lib/auth";

const API_URL =
  process.env.NEXT_PUBLIC_SERVER_PORT || "http://localhost:5000";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

type RouteProps = {
  params: Promise<{ path: string[] }>;
};

async function forward(request: NextRequest, { params }: RouteProps) {
  const session = await auth.api.getSession({ headers: request.headers });
  const { path } = await params;

  // Create the JWT that the Express server will verify.
  let token = "";

  if (session?.user) {
    token = await new SignJWT({
      id: session.user.id,
      email: session.user.email,
      role: session.user.role || "customer",
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("1h")
      .sign(secret);
  }

  const headers = new Headers();
  const contentType = request.headers.get("content-type");

  if (contentType) {
    headers.set("content-type", contentType);
  }

  if (token) {
    headers.set("authorization", `Bearer ${token}`);
  }

  const method = request.method;
  const body =
    method === "GET" || method === "HEAD"
      ? undefined
      : await request.arrayBuffer();

  try {
    const response = await fetch(
      `${API_URL}/${path.join("/")}${request.nextUrl.search}`,
      {
        method,
        headers,
        body,
        cache: "no-store",
      },
    );

    const data = await response.arrayBuffer();

    return new NextResponse(data, {
      status: response.status,
      headers: {
        "content-type":
          response.headers.get("content-type") || "application/json",
      },
    });
  } catch {
    return NextResponse.json(
      { message: "Could not connect to the server. Please try again." },
      { status: 503 },
    );
  }
}

export {
  forward as GET,
  forward as POST,
  forward as PATCH,
  forward as PUT,
  forward as DELETE,
};

import { NextRequest, NextResponse } from "next/server";

import { auth } from "@/lib/auth";

const API_URL =
  process.env.NEXT_PUBLIC_SERVER_PORT || "http://localhost:5000";

type RouteProps = {
  params: Promise<{ path: string[] }>;
};

async function forward(request: NextRequest, { params }: RouteProps) {
  const { path } = await params;

  // Ask Better Auth for the JWT of the logged in user.
  // The Express server checks this token with the JWKS public keys.
  let token = "";

  const session = await auth.api.getSession({ headers: request.headers });

  if (session?.user) {
    try {
      const result = await auth.api.getToken({ headers: request.headers });
      token = result.token;
    } catch {
      return NextResponse.json(
        { message: "Could not create your session token. Please sign in again." },
        { status: 401 },
      );
    }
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

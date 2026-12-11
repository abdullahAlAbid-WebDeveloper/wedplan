import { NextRequest, NextResponse } from "next/server";

import { auth } from "@/lib/auth";

// The Express server URL.
const API_URL =
  process.env.NEXT_PUBLIC_SERVER_PORT || "http://localhost:5000";

type RouteProps = {
  params: Promise<{ path: string[] }>;
};

// Every protected browser call goes through this file.
// Example: /api/backend/users/me -> http://localhost:5000/users/me
async function handleRequest(request: NextRequest, { params }: RouteProps) {
  const { path } = await params;

  // Step 1: ask Better Auth for the logged in user's JWT.
  // The Express server checks this token with the JWKS public keys.
  let token = "";
  const session = await auth.api.getSession({ headers: request.headers });

  if (session?.user) {
    try {
      const result = await auth.api.getToken({ headers: request.headers });
      token = result.token;
    } catch {
      return NextResponse.json(
        {
          message:
            "Could not create your session token. Please sign in again.",
        },
        { status: 401 },
      );
    }
  }

  // Step 2: copy the headers the Express server needs.
  const headers = new Headers();
  const contentType = request.headers.get("content-type");

  if (contentType) {
    headers.set("content-type", contentType);
  }

  if (token) {
    headers.set("authorization", `Bearer ${token}`);
  }

  // GET and HEAD requests do not have a body.
  const method = request.method;
  const body =
    method === "GET" || method === "HEAD"
      ? undefined
      : await request.arrayBuffer();

  // Step 3: send the request to Express and return its response.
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
  handleRequest as GET,
  handleRequest as POST,
  handleRequest as PATCH,
  handleRequest as PUT,
  handleRequest as DELETE,
};

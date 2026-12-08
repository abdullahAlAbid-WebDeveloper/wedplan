// All protected calls go through the Next.js proxy, which adds the JWT.
export async function apiRequest(
  path: string,
  options: RequestInit = {},
) {
  const headers = new Headers(options.headers);

  if (options.body && !headers.has("content-type")) {
    headers.set("content-type", "application/json");
  }

  try {
    const response = await fetch(`/api/backend${path}`, {
      ...options,
      headers,
      cache: "no-store",
    });

    const data = await response.json().catch(() => null);

    return {
      ok: response.ok,
      status: response.status,
      data,
    };
  } catch {
    return {
      ok: false,
      status: 0,
      data: { message: "Could not connect to the server. Please try again." },
    };
  }
}

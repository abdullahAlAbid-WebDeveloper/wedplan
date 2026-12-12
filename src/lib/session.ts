import { headers } from "next/headers";
import { ObjectId } from "mongodb";

import { auth, db } from "@/lib/auth";

// The logged in user, read on the server for protected pages.
export type TSessionUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  image?: string;
  isBlocked: boolean;
};

// Returns the logged in user, or null when nobody is signed in.
export async function getSessionUser(): Promise<TSessionUser | null> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    return null;
  }

  // isBlocked lives in the Mongo user document, not in the session.
  let isBlocked = false;

  if (ObjectId.isValid(session.user.id)) {
    const user = await db
      .collection("user")
      .findOne({ _id: new ObjectId(session.user.id) });

    isBlocked = user?.isBlocked === true;
  }

  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    role: session.user.role || "customer",
    image: session.user.image || "",
    isBlocked,
  };
}

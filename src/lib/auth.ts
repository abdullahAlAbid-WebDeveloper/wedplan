import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

// This file controls sign up, sign in and sessions.
// Better Auth saves its own data in MongoDB (user, session, account, jwks).

// On Vercel a file can be loaded again inside a new function sandbox.
// Keeping the connection promise on globalThis means the whole server reuses
// ONE connection, instead of opening a new one and hitting
// "MongoTopologyClosedError: Topology is closed".
const globalForMongo = globalThis as typeof globalThis & {
  mongoClientPromise?: Promise<MongoClient>;
};

if (!globalForMongo.mongoClientPromise) {
  const newClient = new MongoClient(process.env.MONGODB_URI as string);
  globalForMongo.mongoClientPromise = newClient.connect();
}

// Wait until MongoDB is really connected before Better Auth starts using it.
const client = await globalForMongo.mongoClientPromise;

// Exported so the dashboard guard can read isBlocked from the same collection.
export const db = client.db("wedplan");

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,

  // These sites are allowed to start a sign in / sign up request.
  // Example in .env: TRUSTED_ORIGINS=http://localhost:3000,https://your-app.vercel.app
  trustedOrigins: (process.env.TRUSTED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter((origin) => origin !== ""),

  database: mongodbAdapter(db, {
    client,
  }),

  // Extra field on every user. It can only be "customer", "vendor" or "admin".
  user: {
    additionalFields: {
      role: {
        type: "string",
        input: true,
        defaultValue: "customer",
      },
    },
  },

  emailAndPassword: {
    enabled: true,
    // Better Auth uses 8 by default. The assignment asks for 6.
    minPasswordLength: 6,
  },

  // Public sign up can only create customers and vendors.
  // Even if someone sends role: "admin", it is stored as "customer".
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          if (user.role !== "vendor") {
            return { data: { ...user, role: "customer" } };
          }

          return { data: user };
        },
      },
    },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  // The jwt() plugin gives the Express server a signed token for each user.
  plugins: [
    jwt({
      jwt: {
        // Only these fields are put inside the token.
        // The Express server reads them after it verifies the token.
        definePayload: (session) => ({
          id: session.user.id,
          name: session.user.name,
          email: session.user.email,
          role: session.user.role || "customer",
        }),
      },
    }),
  ],

  // Keep the session in the database only.
  // Earlier we cached the session (and the user's profile image) inside a
  // cookie. A base64 profile image made that cookie grow to ~100KB, so the
  // browser stored 20+ "better-auth.session_data.N" cookies and login broke.
  session: {
    cookieCache: {
      enabled: false,
    },
  },
});

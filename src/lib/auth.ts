import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db("wedplan");
export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  user: {
    additionalFields: {
      role: {
        type: "string",
        input: true,
        defaultValue: "customer",
      },
    },
  },

  //...other options
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {},
  plugins: [
    jwt({
      jwt: {
        // Put the fields we need inside the JWT.
        // The Express server reads these values after it verifies the token.
        definePayload: (session) => ({
          id: session.user.id,
          name: session.user.name,
          email: session.user.email,
          role: session.user.role || "customer",
        }),
      },
    }),
  ],
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    },
  },
});

import { betterAuth } from "better-auth";
import { db, mongo_client } from "./database.server";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";
import { GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET } from "$app/env/private";


export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client:mongo_client,
  }),

  advanced: {
    database: {
      joins: true,
    },
  },

  plugins: [sveltekitCookies(getRequestEvent)],

  emailAndPassword: { 
    enabled: true, 
  },
  trustedOrigins: [
    'https://homework2-bk-8e9d.vercel.app',
    'https://homework2-qddlik855-bk-8e9d.vercel.app',
		'https://homework2-cubbott4l-bk-8e9d.vercel.app',
		'http://localhost:5173'
	],

  socialProviders: { 
        github: { 
            clientId: GITHUB_CLIENT_ID, 
            clientSecret: GITHUB_CLIENT_SECRET, 
        } 
    }
});
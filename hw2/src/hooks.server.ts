import { auth } from "#lib/auth.server.js";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env";
import { redirect } from "@sveltejs/kit";

// called everytime the server receives a request
export async function handle({ event, resolve }) {

  const session = await auth.api.getSession({
    headers: event.request.headers,
  });

  // redirect non public stuff back to root!!!
  if (!session && !(event.url.pathname === "/" || event.url.pathname.startsWith("/api/auth"))){
    return redirect(303, '/');
  }

  if (session && event.url.pathname === "/" ){
    return redirect(303, '/todos');
  }
  
  event.locals.session = null;
  event.locals.user = null;
  // Make session and user available on server
  if (session) {
    event.locals.session = session.session;
    event.locals.user = session.user;
  }

  return svelteKitHandler({ event, resolve, auth, building });
}
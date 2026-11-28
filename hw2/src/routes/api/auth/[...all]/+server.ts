// Apparently this is needed! {shrug emote} I'm too tired of this homework to care about why
import { auth } from "#lib/auth.server.js";
import type { RequestHandler } from "@sveltejs/kit";
export const GET: RequestHandler = async ({ request }) => auth.handler(request);
export const POST: RequestHandler = async ({ request }) => auth.handler(request);
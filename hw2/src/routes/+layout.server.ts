import type { LayoutServerLoad } from './$types';
import { getRequestEvent } from '$app/server';

export const load: LayoutServerLoad = async ({ params }) => {
	const event = getRequestEvent()
	const user = event.locals.user; // temp until we get auth...
	// console.log("user", user)
};
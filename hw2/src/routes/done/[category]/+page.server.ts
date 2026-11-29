import type { PageServerLoad } from './$types';
import {getTasks, toggleTaskAction} from '#lib/database.server.ts';
import type { Actions } from './$types';


export const load: PageServerLoad = async ({locals, params}) => {
	const tasks = await getTasks(locals, true, params.category);
	return {tasks};
};

export const actions: Actions = {
	toggleTask: async ({request}) => {return await toggleTaskAction(request)}
};
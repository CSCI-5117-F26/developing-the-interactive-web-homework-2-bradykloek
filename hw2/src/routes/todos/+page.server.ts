import type { Actions } from './$types';
import type { PageServerLoad } from './$types';
import {getTasks, getCategories, addTaskAction, toggleTaskAction} from '#lib/database.server.ts';

export const load: PageServerLoad = async ({locals, params}) => {
    const tasks = await getTasks(locals, false);
    const categories = await getCategories(locals);

	return {tasks, categories};
};

export const actions: Actions = {
    addTask: async ({request}) => {return await addTaskAction(request)},
    toggleTask: async ({request}) => {return await toggleTaskAction(request)}
};

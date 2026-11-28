import type { Actions } from './$types';
import type { PageServerLoad } from './$types';
import {getTasks, getCategories, addTaskAction, toggleTaskAction} from '#lib/database.server.ts';

export const load: PageServerLoad = async ({params}) => {
    const tasks = await getTasks(false);
    const categories = await getCategories();

	return {tasks, categories};
};

export const actions: Actions = {
    addTask: async ({request}) => {addTaskAction(request)},
    toggleTask: async ({request}) => {toggleTaskAction(request)}
};

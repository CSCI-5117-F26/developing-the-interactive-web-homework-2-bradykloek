import type { Actions } from './$types';
import type { PageServerLoad } from './$types';
import {getTasks, addTaskAction, toggleTaskAction, deleteCategoryAction} from '#lib/database.server.ts';

export const load: PageServerLoad = async ({locals, params}) => {
    const tasks = await getTasks(locals, false, params.category);
    return {tasks};
};

export const actions: Actions = {
    addTask: async ({request}) => {return await addTaskAction(request)},
    toggleTask: async ({request}) => {return await toggleTaskAction(request)},
    deleteCategory: async ({request}) => {return await deleteCategoryAction(request)}
};
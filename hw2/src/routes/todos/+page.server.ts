import { fail } from '@sveltejs/kit';
import {addTask} from '#lib/database.server.ts';
import type { Actions } from './$types';
import type { PageServerLoad } from './$types';
import {getTasks, getCategories} from '#lib/database.server.ts';

export const load: PageServerLoad = async () => {
	const dbTasks = await getTasks(false, 'all');
	const tasks = dbTasks.map((dbTask) => ({
		id: dbTask._id.toString(),
		text: String(dbTask.text ?? ""),
		complete: Boolean(dbTask.complete),
		category: String(dbTask.category ?? "Uncategorized")
	}));

    const categories = await getCategories();

	return {tasks, categories};
};
export const actions: Actions = {
    addTask: async ({request}) => {
        const data = await request.formData();
        const task = String(data.get("task") ?? "");
        const category = String(data.get("category") ?? "Uncategorized");

        if (!task) return fail(400, "You must input a task name");

        await addTask(task, category);
    }
};
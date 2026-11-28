import { fail } from '@sveltejs/kit';
import {addTask} from '#lib/database.server.ts';
import type { Actions } from './$types';

export const actions: Actions = {
    addTask: async ({request}) => {
        const data = await request.formData();
        const task = String(data.get("task") ?? "");
        const category = String(data.get("category") ?? "Uncategorized");

        if (!task) return fail(400, "You must input a task name");

        await addTask(task, category);
    }
};
import {toggleTaskAction, editTaskAction, deleteTaskAction} from '#lib/database.server.ts';
import type { Actions } from './$types';
import type { PageServerLoad } from "./$types";
import { getTask } from "#lib/database.server.ts";
import { error } from "@sveltejs/kit";

export const load: PageServerLoad = async ({locals, params }) => {
	const task = await getTask(locals, params.id);

	if (!task) {
		throw error(404, "Task not found");
	}
	return { task };
};
export const actions: Actions = {
    toggleTask: async ({request}) => {return await toggleTaskAction(request)},
    editTask: async ({request}) => {return await editTaskAction(request)},
    deleteTask: async ({request}) => {return await deleteTaskAction(request)}
};
import {toggleTaskAction} from '#lib/database.server.ts';
import type { Actions } from './$types';

export const actions: Actions = {
    toggleTask: async ({request}) => {toggleTaskAction(request)}
};
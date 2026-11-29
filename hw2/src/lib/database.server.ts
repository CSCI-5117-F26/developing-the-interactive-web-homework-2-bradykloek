// Database startercode from kluver-flashcards. Thanks!
import { MONGODB_URI } from "$app/env/private";
import { fail, redirect } from '@sveltejs/kit';
import { BSON, MongoClient, ObjectId } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";
import { auth } from "#lib/auth.server.js";
//https://www.mongodb.com/docs/drivers/node/current/data-formats/extended-json/

export const EJSON = BSON.EJSON;

export const mongo_client = new MongoClient(MONGODB_URI);
attachDatabasePool(mongo_client);

export const db = mongo_client.db("tasks");

async function getUser(request: Request) {
	const session = await auth.api.getSession({
		headers: request.headers
	});
	return session?.user.id ?? null;
}

export async function addTaskAction(request: Request){
    const user = await getUser(request);
    if (!user) return fail(400, "Unauthorized");
    const data = await request.formData();
    const task = String(data.get("task") ?? "");
    const category = String(data.get("category") ?? "Uncategorized");

    if (!task) return fail(400, "Task Name cannot be empty");

    await db.collection("tasks").insertOne({
        text: task,
        user: user,
        complete: false,
        category: category,
        timestamp: Date.now()
    });
}

export async function toggleTaskAction(request: Request){
    const user = await getUser(request);
    if (!user) return fail(400, "Unauthorized");
    const data = await request.formData();
    const taskId = String(data.get("taskId") ?? "").trim();
    if (!ObjectId.isValid(taskId)) return fail(400, "TaskID Invalid");
    const objId = new ObjectId(taskId);
    const task = await db.collection("tasks").findOne({_id: objId});
    if (!task) return fail(400, "Task not found");
    if (task.user != user) return fail(400, "Invalid User");

    await db.collection("tasks").updateOne(
        {_id: objId},
        {$set : {complete: !task.complete}}
    )
}

export async function editTaskAction(request: Request){
    const user = await getUser(request);
    if (!user) return fail(400, "Unauthorized");
    const data = await request.formData();

    const taskId = String(data.get("taskId") ?? "").trim();
    const newText = String(data.get("text") ?? "").trim();
    const newCategory = String(data.get("category") ?? "Uncategorized").trim();
    if (!newText) return fail(400, "Task Name cannot be empty");;

    if (!ObjectId.isValid(taskId)) return fail(400, "TaskID Invalid");;
    const objId = new ObjectId(taskId);
    const task = await db.collection("tasks").findOne({_id: objId});
    if (!task) return fail(400, "Task not found");
    if (task.user != user) return fail(400, "Invalid User");

    await db.collection("tasks").updateOne({_id: objId},
        {$set : {text: newText, category: newCategory}}
    );
}

export async function deleteTaskAction(request: Request){
    const user = await getUser(request);
    if (!user) return fail(400, "Unauthorized");
    const data = await request.formData();
    const taskId = String(data.get("taskId") ?? "").trim();
    if (!ObjectId.isValid(taskId)) return fail(400, "TaskID Invalid");
    const objId = new ObjectId(taskId);

    const task = await db.collection("tasks").findOne({_id: objId});
    if (!task) return fail(400, "Task not found");
    if (task.user != user) return fail(400, "Invalid User");

    await db.collection("tasks").deleteOne({_id: objId},);
    return redirect(303, '/todos/');
}

export async function deleteCategoryAction(request: Request){
    const user = await getUser(request);
    if (!user) return fail(400, "Unauthorized");
    const data = await request.formData();
    const category = String(data.get("category")).trim();
    if (category === "Uncategorized" || category === "All") return;
    await db.collection("tasks").updateMany({user:user, category: category},
        {$set : {category: "Uncategorized"}}
    );
    return redirect(303, '/todos/');
}

export async function getTask(locals:App.Locals, taskId: string) {
    const user = locals.user?.id;
    if (!user) return fail(400, "Unauthorized");

    if (!ObjectId.isValid(taskId)) return null;
    const dbTask = await db.collection("tasks").findOne({_id: new ObjectId(taskId)});

    if (!dbTask) return null;
    if (dbTask.user != user) return null;
    return {
        id: dbTask._id.toString(),
        user: user,
		text: String(dbTask.text ?? ""),
		complete: Boolean(dbTask.complete),
		category: String(dbTask.category ?? "Uncategorized")
    }
}


export async function getTasks(locals: App.Locals, complete: boolean, category: string = "All") {
    const user = locals.user?.id;
    if (!user) return fail(400, "Unauthorized");
    const filter: {user: string, complete: boolean, category?: string} = {user: user, complete: complete}
    if (category !== "All") filter.category = category;
    const dbTasks = await db.collection("tasks").find(filter).sort({timestamp: -1}).toArray();
    return dbTasks.map((dbTask) => ({
		id: dbTask._id.toString(),
        user: dbTask.user,
		text: String(dbTask.text ?? ""),
		complete: Boolean(dbTask.complete),
		category: String(dbTask.category ?? "Uncategorized")
	}));
}

export async function getCategories(locals: App.Locals){
    const user = locals.user?.id;
    return await db.collection("tasks").distinct("category", {user:user});
}
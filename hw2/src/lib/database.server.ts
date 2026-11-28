// Database startercode from kluver-flashcards. Thanks!
import { MONGODB_URI } from "$app/env/private";
import { fail, redirect } from '@sveltejs/kit';
import { BSON, MongoClient, ObjectId } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";
//https://www.mongodb.com/docs/drivers/node/current/data-formats/extended-json/

export const EJSON = BSON.EJSON;

export const mongo_client = new MongoClient(MONGODB_URI);
attachDatabasePool(mongo_client);

export const db = mongo_client.db("tasks");

export async function getTasks(complete: boolean, category: string = "All") {
    const filter: {complete: boolean, category?: string} = {complete: complete}
    if (category !== "All") filter.category = category;
    const dbTasks = await db.collection("tasks").find(filter).sort({timestamp: -1}).toArray();
    return dbTasks.map((dbTask) => ({
		id: dbTask._id.toString(),
		text: String(dbTask.text ?? ""),
		complete: Boolean(dbTask.complete),
		category: String(dbTask.category ?? "Uncategorized")
	}));
}

// export async function addTask(taskText: string, category: string = "Uncategorized") {
//     await db.collection("tasks").insertOne({
//         text: taskText,
//         complete: false,
//         category: category,
//         timestamp: Date.now()
//     });
// }

export async function addTaskAction(request: Request){
    const data = await request.formData();
    const task = String(data.get("task") ?? "");
    const category = String(data.get("category") ?? "Uncategorized");

    if (!task) return fail(400, "Task Name cannot be empty");

    await db.collection("tasks").insertOne({
        text: task,
        complete: false,
        category: category,
        timestamp: Date.now()
    });
}

// export async function toggleTask(taskId: string) {
//     if (!ObjectId.isValid(taskId)) return;
//     const objId = new ObjectId(taskId);
//     const task = await db.collection("tasks").findOne({_id: objId});
//     if (!task) return;

//     await db.collection("tasks").updateOne(
//         {_id: objId},
//         {$set : {complete: !task.complete}}
//     )
// }

export async function toggleTaskAction(request: Request){
    const data = await request.formData();
    const taskId = String(data.get("taskId") ?? "").trim();
    if (!ObjectId.isValid(taskId)) return fail(400, "TaskID Invalid");;
    const objId = new ObjectId(taskId);
    const task = await db.collection("tasks").findOne({_id: objId});
    if (!task) return fail(400, "Task not found");;

    await db.collection("tasks").updateOne(
        {_id: objId},
        {$set : {complete: !task.complete}}
    )
}

export async function editTaskAction(request: Request){
    const data = await request.formData();

    const taskId = String(data.get("taskId") ?? "").trim();
    const newText = String(data.get("text") ?? "").trim();
    const newCategory = String(data.get("category") ?? "Uncategorized").trim();
    if (!newText) return fail(400, "Task Name cannot be empty");;

    if (!ObjectId.isValid(taskId)) return fail(400, "TaskID Invalid");;
    const objId = new ObjectId(taskId);
    await db.collection("tasks").updateOne({_id: objId},
        {$set : {text: newText, category: newCategory}}
    );
}

export async function deleteTaskAction(request: Request){
    const data = await request.formData();
    const taskId = String(data.get("taskId") ?? "").trim();
    if (!ObjectId.isValid(taskId)) return fail(400, "TaskID Invalid");
    const objId = new ObjectId(taskId);
    await db.collection("tasks").deleteOne({_id: objId},);
    return redirect(303, '/todos/');
}

export async function deleteCategoryAction(request: Request){
    const data = await request.formData();
    const category = String(data.get("category")).trim();
    if (category === "Uncategorized" || category === "All") return;
    await db.collection("tasks").updateMany({category: category},
        {$set : {category: "Uncategorized"}}
    );
    return redirect(303, '/todos/');
}

export async function getTask(taskId: string) {
    if (!ObjectId.isValid(taskId)) return null;
    const dbTask = await db.collection("tasks").findOne({_id: new ObjectId(taskId)});
    if (!dbTask) return null;
    return {
        id: dbTask._id.toString(),
		text: String(dbTask.text ?? ""),
		complete: Boolean(dbTask.complete),
		category: String(dbTask.category ?? "Uncategorized")
    }
}

export async function getCategories(){
    return await db.collection("tasks").distinct("category");
}
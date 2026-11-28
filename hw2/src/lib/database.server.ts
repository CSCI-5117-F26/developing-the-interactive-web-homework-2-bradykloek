// Database startercode from kluver-flashcards. Thanks!
import { MONGODB_URI } from "$app/env/private";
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
    return await db.collection("tasks").find(filter).sort({timestamp: -1}).toArray();
}


export async function addTask(taskText: string, category: string = "Uncategorized") {
    await db.collection("tasks").insertOne({
        text: taskText,
        complete: false,
        category: category,
        timestamp: Date.now()
    });
}

export async function toggleTask(taskId: string) {
    if (!ObjectId.isValid(taskId)) return;
    const objId = new ObjectId(taskId);
    const task = await db.collection("tasks").findOne({_id: objId});
    if (!task) return;

    await db.collection("tasks").updateOne(
        {_id: objId},
        {$set : {complete: !task.complete}}
    )
}

export async function getTask(taskId: string) {
    if (!ObjectId.isValid(taskId)) return null;
    return await db.collection("tasks").findOne({_id: new ObjectId(taskId)});
}

export async function getCategories(){
    return await db.collection('tasks').distinct('category');
}
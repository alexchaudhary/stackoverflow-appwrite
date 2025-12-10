import {commentCollection, db } from "../name.ts"
import { databases } from "./config"
import {Permission} from "node-appwrite"

export default async function createCommentCollection() {

    //creating collection

    await databases.createCollection(db, commentCollection, commentCollection,[
        Permission.create("users"),
        Permission.read("any"),
        Permission.read("users"),
        Permission.update("users"),
        Permission.delete("users"),
    ])
    console.log("Comment collection created")

    //creating Attributes
    await Promise.all([
        databases.createStringAttribute(db, commentCollection, "content", 10000, true),
        databases.createEnumAttribute(db, commentCollection, "type", ["answer", "question"], true),
        databases.createStringAttribute(db, commentCollection, "typeId", 50, true),
        databases.createStringAttribute(db, commentCollection, "author", 50, true),
    ])
}
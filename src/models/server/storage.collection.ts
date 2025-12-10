

import { questionAttachmentBucket } from "../name";
import { storage } from "./config";
import { Permission } from "node-appwrite";

export default async function getOrCreateStorage() {
    try {
        await storage.getBucket(questionAttachmentBucket);
        console.log("Storage Connected");
    } catch (error) {
        await storage.createBucket(
            questionAttachmentBucket,
            questionAttachmentBucket,
            [
                Permission.create("users"),
                Permission.read("any"),
                Permission.read("users"),
                Permission.update("users"),
                Permission.delete("users"),
            ],
            false,
            undefined,
            undefined,
            ["jpg", "png", "gif", "jpeg", "webp", "heic"]
        );
        console.log("Storage Created");
    }
}


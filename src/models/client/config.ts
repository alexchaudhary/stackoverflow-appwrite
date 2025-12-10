import env from "@app/env"
import { Client, Account, Avatars, Databases, Storage } from "appwrite"

const client = new Client()
        .setEndpoint(`env.appwrite.endpoint`) //API Endpoint
        .setProject(`env.appwrite.projectId`)  //ProjectId

const databases = new Databases(client)

const account = new Account(client)     

const avatars = new Avatars(client)      

const stoarge = new Storage(client)      


export { client, databases, account, avatars, storage }
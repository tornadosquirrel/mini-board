import "dotenv/config";
import { MongoClient, ObjectId } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI); //비밀번호 변경함

await client.connect();

console.log("MongoDB 연결 성공!");

const db = client.db("mini-board");

export const posts = db.collection("posts");
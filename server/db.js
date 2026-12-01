import "dotenv/config";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI); //비밀번호 변경함

await client.connect();

console.log("MongoDB 연결 성공!");

const db = client.db("mini-board");
const posts = db.collection("posts");

await posts.insertOne({
  name: "테스트",
  score: 100
});
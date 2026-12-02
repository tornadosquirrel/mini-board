import "dotenv/config";
import mongoose from "mongoose";

await mongoose.connect(process.env.MONGODB_URI, {
  dbName: "mini-board"
});

console.log("MongoDB 연결 성공!");
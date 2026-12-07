import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    trim: true,
    required: [true, "제목을 작성해 주세요."],
  },
  content: {
    type: String,
    trim: true
  }
});

postSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();

    delete ret._id;
    delete ret.__v;

    return ret;
  }
});

const Post = mongoose.model("Post", postSchema);

export default Post;
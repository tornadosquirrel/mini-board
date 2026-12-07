import { Router } from "express";
import validatePost from "../middleware/validatePost.js";
import * as controller from "../controllers/postController.js"

const router = Router();

router.route("/")
  .get(controller.getPosts)

  .post(validatePost, controller.createPost);

router.route("/:id")
  .delete(controller.deletePost)

  .put(validatePost, controller.editPost);

export default router;
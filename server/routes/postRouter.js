import { Router } from "express";
import validatePost from "../middleware/validatePost.js";
import handleOtherMethods from "../middleware/handleOtherMethods.js";
import * as controller from "../controllers/postController.js"

const router = Router();

router.route("/")
  .get(controller.getPosts)
  .post(validatePost, controller.createPost)
  .all(handleOtherMethods("GET, HEAD, POST"));

router.route("/:id")
  .delete(controller.deletePost)
  .put(validatePost, controller.editPost)
  .all(handleOtherMethods("PUT, DELETE"));

export default router;
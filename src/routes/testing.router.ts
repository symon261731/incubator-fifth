import { Router } from "express";
import { blogRepository } from "../enteties/blogs/repositories/blogs.repository";
import { postRepository } from "../enteties/posts/repositories/posts.repository";
import { userRepository } from "../enteties/users/applications/users.repository";

const testingRouter = Router();

testingRouter.delete("/all-data", async (_, res) => {
  await blogRepository.deleteAllBlogs();
  await postRepository.deleteAllPosts();
  await userRepository.deleteAllUsers();

  res.status(204).send("All data deleted");
  console.log("All data deleted");
  return;
});

export default testingRouter;

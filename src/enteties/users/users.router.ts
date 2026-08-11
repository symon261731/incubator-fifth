import { Router } from "express";
import { getUsersHandler } from "./handlers/getUsers.handler";
import { createUserHandler } from "./handlers/createUser.handler";
import { deleteUserHandler } from "./handlers/deleteUser.handler";
import { authMiddleware } from "../../features/auth/middlewares";
import { paginationParamsMiddleware } from "../../core/middlewares/paginationParams.middleware";

const usersRouter = Router();

usersRouter
  .get("", authMiddleware, paginationParamsMiddleware, getUsersHandler)
  .post("", authMiddleware, createUserHandler)
  .delete("", authMiddleware, deleteUserHandler);

export default usersRouter;

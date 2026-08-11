import { Router } from "express";
import { loginHandler } from "./handlers/login.handler";

const authRouter = Router();

authRouter.post("/login", loginHandler);

export default authRouter;

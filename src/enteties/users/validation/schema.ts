import * as z from "zod";

export const createUserSchema = z.object({
  login: z
    .string()
    .min(3)
    .max(10)
    .regex(/^[a-zA-Z0-9_-]*$/),
  password: z.string().min(6).max(20),
  email: z.string().regex(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/),
});

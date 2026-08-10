import { Request, Response } from "express";
import { CreateUserDTO } from "../types/input";
import { UserWithId } from "../types";
import { createUserSchema } from "../validation/schema";
import { ErrorResponse } from "../../../core";
import { formatError } from "../../../helpers/formatError";
import { userService } from "../services/user.service";
import { usersQueryRepository } from "../repositories/usersQuery.repository";

export async function createUserHandler(
  req: Request<{}, {}, CreateUserDTO, {}>,
  res: Response<UserWithId | ErrorResponse>,
) {
  const { login, password, email } = req.body;

  const validationResult = createUserSchema.safeParse({
    login,
    password,
    email,
  });

  if (!validationResult.success) {
    res.status(400).send({
      errorsMessages: formatError(validationResult.error),
    });
    return;
  }

  const isUserExistByEmail = await usersQueryRepository.getUserByEmail(email);
  const isUserExistByLogin = await usersQueryRepository.getUserByLogin(login);

  if (Boolean(isUserExistByEmail) || Boolean(isUserExistByLogin)) {
    res.status(400).send({
      errorsMessages: [
        { field: "email", message: "User with this email already exists" },
      ],
    });
    return;
  }

  const result = await userService.createUser(validationResult.data);

  if (!result) {
    res.sendStatus(500).send({
      errorsMessages: [{ field: "server error", message: "server error" }],
    });
  }

  res.status(201).send(result);
}

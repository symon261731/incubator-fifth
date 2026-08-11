import { Request, Response } from "express";
import { usersQueryRepository } from "../../../enteties/users/applications/usersQuery.repository";
import { bcryptService } from "../helpers/bcrypt.service";
import { ErrorResponse } from "../../../core";

export async function loginHandler(
  req: Request<{}, {}, { loginOrEmail: string; password: string }, {}>,
  res: Response<ErrorResponse>,
) {
  const { loginOrEmail, password } = req.body;

  const user = await usersQueryRepository.getUserByLoginOrEmail(loginOrEmail);

  if (!user) {
    res.status(401).send({
      errorsMessages: [
        { message: "Invalid credentials", field: "loginOrEmail" },
      ],
    });
    return;
  }

  const isPasswordValid = await bcryptService.checkPassword(
    password,
    user.password,
  );

  if (!isPasswordValid) {
    res.status(401).send({
      errorsMessages: [
        { message: "Invalid credentials", field: "loginOrEmail" },
      ],
    });
    return;
  }

  res.status(200).send();
}

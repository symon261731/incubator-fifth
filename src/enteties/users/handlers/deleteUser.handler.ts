import { Request, Response } from "express";
import { userService } from "../services/user.service";

export async function deleteUserHandler(
  req: Request<{ id: string }, {}, {}, {}>,
  res: Response,
) {
  const { id } = req.params;

  const result = await userService.deleteUserById(id);

  if (!result) {
    res.sendStatus(404).send();
    return;
  }

  res.sendStatus(204).send();
}

import { Request, Response } from "express";
import { GetUserParams } from "../types/input";
import { usersQueryRepository } from "../applications/usersQuery.repository";
import { mapToPaginatedOutput } from "../../../helpers/paginateData";
import { mapMongoUser } from "../helpers/mapMongoUser";
import { GetUsersOutput } from "../types/output";

export async function getUsersHandler(
  req: Request<{}, {}, {}, GetUserParams>,
  res: Response<GetUsersOutput>,
) {
  const {
    searchEmailTerm,
    searchLoginTerm,
    sortBy,
    sortDirection,
    pageNumber,
    pageSize,
  } = req.query;

  const params: GetUserParams = {
    searchEmailTerm,
    searchLoginTerm,
    sortBy,
    sortDirection,
    pageNumber,
    pageSize,
  };

  const users = await usersQueryRepository.getAllUsers(params);

  const paginatedUsers = mapToPaginatedOutput(
    users,
    { pageNumber, pageSize, totalCount: users.length },
    mapMongoUser,
  );

  res.status(200).send({
    items: paginatedUsers.data,
    ...paginatedUsers.meta,
  });
}

import { UserOutputData, UserWithId, UserWithMongoId } from "../types";

export function mapMongoUser(user: UserWithMongoId): UserOutputData {
  const { _id, password, ...rest } = user;

  return {
    ...rest,
    id: _id.toString(),
  };
}

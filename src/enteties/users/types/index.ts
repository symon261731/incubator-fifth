import { WithId } from "mongodb";

export interface User {
  login: string;
  email: string;
  createdAt: string;
  password: string;
}

export interface UserWithId extends User {
  id: string;
}

export type UserOutputData = Omit<UserWithId, "password">;

export type UserWithMongoId = WithId<User>;

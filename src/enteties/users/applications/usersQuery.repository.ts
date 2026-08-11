import { Filter } from "mongodb";
import { usersCollection } from "../../../db/collections";
import { User, UserWithMongoId } from "../types";
import { GetUserParams } from "../types/input";

interface UsersQueryRepository {
  getAllUsers: (params: GetUserParams) => Promise<UserWithMongoId[]>;
  getUserByEmail: (email: string) => Promise<UserWithMongoId | null>;
  getUserByLogin: (login: string) => Promise<UserWithMongoId | null>;
  getUserByLoginOrEmail: (
    loginOrEmail: string,
  ) => Promise<UserWithMongoId | null>;
}

export const usersQueryRepository: UsersQueryRepository = {
  getUserByEmail: async (email) => {
    const user = await usersCollection.findOne({ email });

    return user;
  },
  getUserByLogin: async (login) => {
    const user = await usersCollection.findOne({ login });

    return user;
  },

  getUserByLoginOrEmail: async (loginOrEmail) => {
    const user = await usersCollection.findOne({
      $or: [{ login: loginOrEmail }, { email: loginOrEmail }],
    });
    return user;
  },

  getAllUsers: async (params) => {
    let filter: Filter<User> = {};

    if (params.searchEmailTerm) {
      filter.email = { $regex: params.searchEmailTerm, $options: "i" };
    }

    if (params.searchLoginTerm) {
      filter.login = { $regex: params.searchLoginTerm, $options: "i" };
    }

    const users = await usersCollection
      .find(filter, {
        sort: { [params.sortBy]: params.sortDirection === "asc" ? 1 : -1 },
      })
      .toArray();

    return users;
  },
};

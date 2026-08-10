import { ObjectId } from "mongodb";
import { usersCollection } from "../../../db/collections";
import { User, UserWithMongoId } from "../types";
import { CreateUserDTO } from "../types/input";

interface UserRepository {
  createUser: (user: CreateUserDTO) => Promise<UserWithMongoId>;
  deleteUser: (id: string) => Promise<boolean>;
}

export const userRepository: UserRepository = {
  createUser: async (data: CreateUserDTO) => {
    const password = data.password;
    const user: User = {
      login: data.login,
      email: data.email,
      createdAt: new Date().toISOString(),
      password,
    };

    const insertResult = await usersCollection.insertOne(user);

    return { ...user, _id: insertResult.insertedId };
  },
  deleteUser: async (id: string) => {
    const result = await usersCollection.deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  },
};

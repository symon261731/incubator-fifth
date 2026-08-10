import { userRepository } from "../repositories/users.repository";
import { UserWithId } from "../types";
import { CreateUserDTO } from "../types/input";

interface UserService {
  createUser: (data: CreateUserDTO) => Promise<UserWithId | undefined>;
  deleteUserById: (id: string) => Promise<boolean>;
}

export const userService: UserService = {
  createUser: async function (data) {
    try {
      const createResult = await userRepository.createUser(data);

      const user: UserWithId = {
        id: createResult._id.toString(),
        login: createResult.login,
        email: createResult.email,
        createdAt: createResult.createdAt,
        password: createResult.password,
      };

      return user;
    } catch (e) {
      console.error(e);
      return undefined;
    }
  },
  deleteUserById: async function (id) {
    try {
      const result = await userRepository.deleteUser(id);
      return result;
    } catch (e) {
      console.error(e);
      return false;
    }
  },
};

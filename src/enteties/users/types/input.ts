import { PaginationParams } from "../../../core";

export interface CreateUserDTO {
  login: string;
  password: string;
  email: string;
}

export interface GetUserParams extends PaginationParams {
  searchLoginTerm: string | null;
  searchEmailTerm: string | null;
}

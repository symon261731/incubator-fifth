import { UserOutputData, UserWithId } from ".";
import { PaginationOutput } from "../../../core";

export interface GetUsersOutput extends PaginationOutput {
  items: UserOutputData[];
}

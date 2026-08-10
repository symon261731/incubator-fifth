import { Collection, Db } from "mongodb";
import { Post } from "../enteties/posts/types";
import { Blog } from "../enteties/blogs/types";
import { User } from "../enteties/users/types";

export const POSTS_COLLECTION_NAME = "posts";
export const BLOGS_COLLECTION_NAME = "blogs";
export const USERS_COLLECTION_NAME = "users";

export let postsCollection: Collection<Post>;

export let blogsCollection: Collection<Blog>;

export let usersCollection: Collection<User>;

export const initCollections = async (db: Db) => {
  postsCollection = db.collection(POSTS_COLLECTION_NAME);
  blogsCollection = db.collection(BLOGS_COLLECTION_NAME);
  usersCollection = db.collection(USERS_COLLECTION_NAME);
};

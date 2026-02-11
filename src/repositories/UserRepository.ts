import { knex } from "../database/database";
import { IUser } from "../models/IUser";

export class UserRepository {
  async getUsers(): Promise<IUser[]> {
    const users = await knex("User");
    return users;
  }

  async getUserByEmail(email: string): Promise<IUser | undefined> {
    const user = await knex("User").where({ email }).first();

    return user;
  }

  async getUserById(id: string): Promise<IUser | undefined> {
    const user = await knex("User").where({ id }).first();

    return user;
  }

  async createUser(user: Omit<IUser, "createdAt" | "updatedAt">) {
    return await knex("User")
      .insert({ ...user })
      .returning(["id", "name", "email", "createdAt"]);
  }

  async deleteUser(id: string): Promise<number> {
    return await knex("User").where({ id }).del();
  }
}

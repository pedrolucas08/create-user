import type { Knex } from "knex";

declare module "knex/types/tables" {
  interface Tables {
    User: {
      id: string;
      name: string;
      email: string;
      password: string;
      createdAt: string;
      updatedAt: string;
    };
  }
}

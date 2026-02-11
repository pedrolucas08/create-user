import { FastifyReply, FastifyRequest } from "fastify";
import { UserService } from "../services/UserService";
import z from "zod";

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  async getUsers(request: FastifyRequest, reply: FastifyReply) {
    const users = await this.userService.getUsers();
    return reply.status(200).send({ users });
  }

  async getUserByEmail(request: FastifyRequest, reply: FastifyReply) {
    const requestParamsEmailSchema = z.object({
      email: z.email("Email inválido"),
    });

    const result = requestParamsEmailSchema.safeParse(request.params);

    if (!result.success) {
      const errors = z.treeifyError(result.error);
      return reply.status(400).send({
        errors: {
          email: errors.properties?.email?.errors[0],
        },
      });
    }

    try {
      const user = await this.userService.getUserByEmail(result.data.email);

      return reply.status(200).send({ user });
    } catch (error) {
      if (error instanceof Error) {
        return reply.status(404).send({ message: error.message });
      }
    }
  }

  async createUser(request: FastifyRequest, reply: FastifyReply) {
    const userSchema = z.object({
      name: z.string().min(3, "Nome precisa ter no mínimo 3 caracteres"),
      email: z.email("Email inválido"),
      password: z.string().min(8, "Senha precisa ter no mínimo 8 caracteres"),
    });

    const result = userSchema.safeParse(request.body);

    if (!result.success) {
      const errors = z.treeifyError(result.error);
      return reply.status(400).send({
        errors: {
          name: errors.properties?.name?.errors[0],
          email: errors.properties?.email?.errors[0],
          password: errors.properties?.password?.errors[0],
        },
      });
    }

    try {
      const user = await this.userService.createUser({ ...result.data });
      return reply.status(201).send({ user });
    } catch (error) {
      if (error instanceof Error) {
        return reply.status(409).send({ message: error.message });
      }
    }
  }

  async deleteUser(request: FastifyRequest, reply: FastifyReply) {
    const requestParamsIdSchema = z.object({
      id: z.uuid(),
    });

    const result = requestParamsIdSchema.safeParse(request.params);

    if (!result.success) {
      const errors = z.treeifyError(result.error);
      return reply.status(400).send({
        errors: {
          id: errors.properties?.id?.errors[0],
        },
      });
    }
    try {
      await this.userService.deleteUser(result.data.id);

      return reply
        .status(200)
        .send({ message: "Usuário deletado com sucesso" });
    } catch (error) {
      if (error instanceof Error) {
        return reply.status(404).send({ message: error.message });
      }
    }
  }
}

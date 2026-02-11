import z from "zod";
import { IUser } from "../models/IUser";
import { UserRepository } from "../repositories/UserRepository";
import bcrypt from "bcrypt";

const userPublicSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  email: z.email(),
  createdAt: z.date(),
});

export class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async getUsers() {
    const users = await this.userRepository.getUsers();

    return users.map((user) => userPublicSchema.parse(user));
  }

  async getUserByEmail(email: string) {
    const user = await this.userRepository.getUserByEmail(email);

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    return userPublicSchema.parse(user);
  }

  async createUser(user: Omit<IUser, "id" | "createdAt" | "updatedAt">) {
    const { name, email, password } = user;

    const checkEmailExists = await this.userRepository.getUserByEmail(email);

    if (checkEmailExists) {
      throw new Error("Usuário já cadastrado");
    }

    const id = crypto.randomUUID();
    const passwordHash = await bcrypt.hash(password, 10);

    return await this.userRepository.createUser({
      id,
      name,
      email,
      password: passwordHash,
    });
  }

  async deleteUser(id: string) {
    const checkIdExists = await this.userRepository.getUserById(id);

    if (!checkIdExists) {
      throw new Error("Esse usuário não existe");
    }

    return await this.userRepository.deleteUser(id);
  }
}

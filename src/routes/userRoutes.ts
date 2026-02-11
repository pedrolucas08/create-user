import { FastifyInstance } from "fastify";
import { UserController } from "../controllers/UserController";

export const userRoutes = (app: FastifyInstance) => {
  const userController: UserController = new UserController();
  app.get("/users", userController.getUsers.bind(userController));
  app.get("/users/:email", userController.getUserByEmail.bind(userController));
  app.post("/users", userController.createUser.bind(userController));
  app.delete("/users/:id", userController.deleteUser.bind(userController));
};

import fastify from "fastify";
import { env } from "./validador/env";
import { userRoutes } from "./routes/userRoutes";

const app = fastify();
app.register(userRoutes);

app
  .listen({ port: env.PORT })
  .then(() => console.log("Servidor rodando em http://localhost:3333"));

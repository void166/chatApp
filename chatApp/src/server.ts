import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { createServer } from "http";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { WebSocketServer } from "ws";
import { useServer } from "graphql-ws/lib/use/ws";
import cors from "cors";
import { json } from "body-parser";

import sequelize from "./config/db";
import { association } from "./models/assocation";
import { typeDefs } from "./graphql/schema";
import { resolvers } from "./graphql/resolver";

const start = async () => {
  const app = express();

  const schema = makeExecutableSchema({ typeDefs, resolvers });

  const httpServer = createServer(app);

  const apollo = new ApolloServer({ schema });
  await apollo.start();

  app.use(
    "/graphql",
    cors<cors.CorsRequest>(),
    json(),
    expressMiddleware(apollo, {
      context: async ({ req }) => ({ req }),
    })
  );

  // WebSocket server
  const wsServer = new WebSocketServer({
    server: httpServer,
    path: "/graphql",
  });

  useServer({ schema }, wsServer);

  // Sequelize
  association();
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
  console.log("DB synced");

  // Listen
  httpServer.listen(4000, () => {
    console.log("🚀 Server ready at http://localhost:4000/graphql");
    console.log("📡 WS ready at ws://localhost:4000/graphql");
  });
};

start();
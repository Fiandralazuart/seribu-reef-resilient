import "dotenv/config";

import http from "node:http";
import { Server } from "socket.io";

import app from "./app";
import { prisma } from "./utils/prisma";
import { PORT, FRONTEND_URL } from "./utils/env";

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: FRONTEND_URL,
    methods: ["GET", "POST"],
  },
});

app.set("io", io);

io.on("connection", (socket) => {
  console.log(`Client ${socket.id} connected`);

  socket.emit("hello", {
    message: "Halo dari Marine Tourism Backend",
  });

  socket.on("disconnect", () => {
    console.log(`Client ${socket.id} disconnected`);
  });
});

server.listen(PORT, () => {
  console.log(`API is ready on port ${PORT}`);
});

async function shutdown() {
  io.close(async () => {
    await prisma.$disconnect();
    console.log("PostgreSQL disconnected");
    process.exit(0);	
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const node_http_1 = __importDefault(require("node:http"));
const socket_io_1 = require("socket.io");
const app_1 = __importDefault(require("./app"));
const prisma_1 = require("./utils/prisma");
const env_1 = require("./utils/env");
const server = node_http_1.default.createServer(app_1.default);
const io = new socket_io_1.Server(server, {
    cors: {
        origin: env_1.FRONTEND_URL,
        methods: ["GET", "POST"],
    },
});
app_1.default.set("io", io);
io.on("connection", (socket) => {
    console.log(`Client ${socket.id} connected`);
    socket.emit("hello", {
        message: "Halo dari Marine Tourism Backend",
    });
    socket.on("disconnect", () => {
        console.log(`Client ${socket.id} disconnected`);
    });
});
server.listen(env_1.PORT, () => {
    console.log(`API is ready on port ${env_1.PORT}`);
});
async function shutdown() {
    io.close(async () => {
        await prisma_1.prisma.$disconnect();
        console.log("PostgreSQL disconnected");
        process.exit(0);
    });
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
//# sourceMappingURL=server.js.map
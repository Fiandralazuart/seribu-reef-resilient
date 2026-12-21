import { Request } from "express";

export const emitSocketEvent = (
    req: Request,
    event: string,
    data: unknown,
) => {
    const io = req.app.get("io");

    if (!io) return;

    io.emit(event, data);
};
import dotenv from "dotenv";

dotenv.config();

export const PORT: number = Number(process.env.PORT) || 3000;
export const NODE_ENV: string = process.env.NODE_ENV || "development";

export const JWT_SECRET: string = process.env.JWT_SECRET || "";
export const JWT_EXPIRES_IN: string = process.env.JWT_EXPIRES_IN || "1d";

export const DATABASE_URL: string = process.env.DATABASE_URL || "";

export const CLIENT_HOST: string =
  process.env.CLIENT_HOST || "http://localhost:3001";

export const FRONTEND_URL: string = process.env.FRONTEND_URL || CLIENT_HOST;

export const LOG_LEVEL: string = process.env.LOG_LEVEL || "info";

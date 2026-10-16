import express from "express";
import authApi from "./auth.api";

const router = express.Router();

router.use("/auth", authApi);

export default router;

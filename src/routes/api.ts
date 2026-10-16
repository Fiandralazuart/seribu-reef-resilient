import express from "express";
import authApi from "./auth.api";
import sitesApi from "./sites.api";

const router = express.Router();

router.use("/auth", authApi);
router.use("/", sitesApi);

export default router;

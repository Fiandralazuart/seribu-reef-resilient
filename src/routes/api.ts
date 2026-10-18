import express from "express";
import authApi from "./auth.api";
import sitesApi from "./sites.api";
import locationApi from "./location.api";
import userApi from "./user.api";

const router = express.Router();

router.use("/auth", authApi);
router.use("/", sitesApi);
router.use("/", locationApi);
router.use("/", userApi);

export default router;

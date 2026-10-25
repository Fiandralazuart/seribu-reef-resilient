import express from "express";
import authApi from "./auth.api";
import sitesApi from "./sites.api";
import locationApi from "./location.api";
import userApi from "./user.api";
import mediaApi from "./media.api";
import weatherApi from "./weather.api";

const router = express.Router();

router.use("/auth", authApi);
router.use("/", sitesApi);
router.use("/", locationApi);
router.use("/", userApi);
router.use("/", mediaApi);
router.use("/", weatherApi);

export default router;

import express from "express";
import authApi from "./auth.api";
import sitesApi from "./sites.api";
import locationApi from "./location.api";
import userApi from "./user.api";
import mediaApi from "./media.api";
import weatherApi from "./weather.api";
import marineApi from "./marine.api";
import reportApi from "./report.api";
import analyticApi from "./analytic.api";
import emergencyApi from "./emergency.api";
import alertApi from "./alert.api";

const router = express.Router();

router.use("/auth", authApi);
router.use("/", sitesApi);
router.use("/", locationApi);
router.use("/", userApi);
router.use("/", mediaApi);
router.use("/", weatherApi);
router.use("/marine", marineApi);
router.use("/", reportApi);
router.use("/", analyticApi);
router.use("/", emergencyApi);
router.use("/", alertApi);

export default router;

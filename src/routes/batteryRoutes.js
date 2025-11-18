import { Router } from "express";
import {
  postBatteryData,
  getBatteryById,
  getBatteryField
} from "../controllers/batteryController.js";

const router = Router();

router.post("/data", postBatteryData);
router.get("/:id", getBatteryById);
router.get("/:id/:field", getBatteryField);

export default router;

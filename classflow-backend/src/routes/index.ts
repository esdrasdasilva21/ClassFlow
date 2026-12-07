
import { Router } from "express";
import { healthController } from "../controllers/health.controller.js";

const router = Router();

router.use(healthController);

export default router;

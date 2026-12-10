
import { Router } from "express";

import healthRoutes from "./health.routes.js";
import classRoutes from "./class.routes.js";
import studentRoutes from "./student.routes.js";

const router = Router();

router.use(healthRoutes);
router.use("/classes", classRoutes);

export default router;

import { Router } from "express";
import { saveThemeController } from "../controllers/saveThemeController";

const router = Router();

// POST /api/saveTheme
router.post("/", saveThemeController);

export default router;
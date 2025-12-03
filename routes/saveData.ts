import { Router } from "express";
import { saveDataController } from "../controllers/saveDataController";

const router = Router();

// POST /api/saveData
router.post("/", saveDataController);

export default router;
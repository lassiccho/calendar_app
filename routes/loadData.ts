import { Router } from "express";
import { loadDataController } from "../controllers/loadDataController";

const router = Router();

// GET /api/loadData/:id
router.get("/:id", loadDataController);

export default router;

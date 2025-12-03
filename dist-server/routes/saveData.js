"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const saveDataController_1 = require("../controllers/saveDataController");
const router = (0, express_1.Router)();
// POST /api/saveData
router.post("/", saveDataController_1.saveDataController);
exports.default = router;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const saveThemeController_1 = require("../controllers/saveThemeController");
const router = (0, express_1.Router)();
// POST /api/saveTheme
router.post("/", saveThemeController_1.saveThemeController);
exports.default = router;

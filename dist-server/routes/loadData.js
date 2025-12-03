"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const loadDataController_1 = require("../controllers/loadDataController");
const router = (0, express_1.Router)();
// GET /api/loadData/:id
router.get("/:id", loadDataController_1.loadDataController);
exports.default = router;

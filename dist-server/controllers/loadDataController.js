"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadDataController = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const loadDataController = (req, res) => {
    const userId = req.params.id;
    const filePath = path_1.default.join(__dirname, "../data", `${userId}.json`);
    fs_1.default.readFile(filePath, "utf-8", (err, data) => {
        if (err) {
            return res.status(404).json({ error: "データが存在しません" });
        }
        try {
            const json = JSON.parse(data);
            res.json(json);
        }
        catch (parseErr) {
            res.status(500).json({ error: "JSON パース失敗" });
        }
    });
};
exports.loadDataController = loadDataController;

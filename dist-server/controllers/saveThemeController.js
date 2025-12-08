"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveThemeController = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const saveThemeController = (req, res) => {
    const { key, data } = req.body;
    if (!key)
        return res.status(400).send("key missing");
    const match = key.match(/^(.+?)_(.+)$/);
    if (!match)
        return res.status(400).send("key format invalid");
    const [, id, type] = match;
    const filePath = path_1.default.join(__dirname, "../data", `${id}.json`);
    let userData = {};
    if (fs_1.default.existsSync(filePath)) {
        const content = fs_1.default.readFileSync(filePath, "utf-8");
        try {
            userData = JSON.parse(content);
        }
        catch {
            userData = {};
        }
    }
    // 上書き
    userData[type] = data;
    fs_1.default.writeFileSync(filePath, JSON.stringify(userData, null, 2));
    res.json({ success: true });
};
exports.saveThemeController = saveThemeController;

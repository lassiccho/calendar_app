"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const loadData_1 = __importDefault(require("./routes/loadData"));
const saveData_1 = __importDefault(require("./routes/saveData"));
const saveTheme_1 = __importDefault(require("./routes/saveTheme"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
// JSON受け取り
app.use(express_1.default.json());
// data ディレクトリ作成
const dataDir = path_1.default.join(__dirname, "data");
if (!fs_1.default.existsSync(dataDir))
    fs_1.default.mkdirSync(dataDir);
// ルーティング
app.use("/api/loadData", loadData_1.default);
app.use("/api/saveData", saveData_1.default);
app.use("/api/saveTheme", saveTheme_1.default);
// dist を静的配信
app.use(express_1.default.static(path_1.default.join(__dirname, "dist")));
// SPA fallback
app.get(/.*/, (_req, res) => {
    res.sendFile(path_1.default.join(__dirname, "dist", "index.html"));
});
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

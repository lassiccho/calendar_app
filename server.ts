import express, { Request, Response } from "express";
import path from "path";
import fs from "fs";
import loadDataRouter from "./routes/loadData";
import saveDataRouter from "./routes/saveData";
import saveThemeRouter from "./routes/saveTheme";

const app = express();
const PORT = process.env.PORT || 3000;

// JSON受け取り
app.use(express.json());

// data ディレクトリ作成
const dataDir = path.join(__dirname, "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

// ルーティング
app.use("/api/loadData", loadDataRouter);
app.use("/api/saveData", saveDataRouter);
app.use("/api/saveTheme", saveThemeRouter);

// dist を静的配信
app.use(express.static(path.join(__dirname, "dist")));

// SPA fallback
app.get(/.*/, (_req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

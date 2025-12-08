import { Request, Response } from "express";
import fs from "fs";
import path from "path";

export const saveThemeController = (req: Request, res: Response) => {
  const { key, data } = req.body;

  if (!key) return res.status(400).send("key missing");

  const match = key.match(/^(.+?)_(.+)$/);
  if (!match) return res.status(400).send("key format invalid");

  const [, id, type] = match;

  const filePath = path.join(__dirname, "../data", `${id}.json`);

  let userData: Record<string, any> = {};

  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, "utf-8");
    try {
      userData = JSON.parse(content);
    } catch {
      userData = {};
    }
  }

  // 上書き
  userData[type] = data;

  fs.writeFileSync(filePath, JSON.stringify(userData, null, 2));
  res.json({ success: true });
};

import { Request, Response } from "express";
import fs from "fs";
import path from "path";

export const loadThemeController = (req: Request, res: Response) => {
  const { id } = req.params;

  if (!id) return res.status(400).json({ error: "id missing" });

  const filePath = path.join(__dirname, "../data", `${id}.json`);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "theme not found" });
  }

  try {
    const content = fs.readFileSync(filePath, "utf-8");
    const json = JSON.parse(content);
    return res.json(json);
  } catch (err) {
    return res.status(500).json({ error: "failed to read json" });
  }
};

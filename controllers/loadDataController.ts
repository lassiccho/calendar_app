import { Request, Response } from "express";
import fs from "fs";
import path from "path";

export const loadDataController = (req: Request, res: Response) => {
  const userId = req.params.id;

  const filePath = path.join(__dirname, "../data", `${userId}.json`);

  fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
      return res.status(404).json({ error: "データが存在しません" });
    }

    try {
      const json = JSON.parse(data);
      res.json(json);
    } catch (parseErr) {
      res.status(500).json({ error: "JSON パース失敗" });
    }
  });
};

import express from "express";
import { db } from "../db.js";

const router = express.Router();

/* READ */
router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM todos");
  res.json(rows);
});

/* CREATE */
router.post("/", async (req, res) => {
  const { text } = req.body;
  const [result] = await db.query("INSERT INTO todos (text) VALUES (?)", [
    text,
  ]);
  res.json({ id: result.insertId, text });
});

/* UPDATE */
router.put("/:id", async (req, res) => {
  const { text } = req.body;
  await db.query("UPDATE todos SET text=? WHERE id=?", [text, req.params.id]);
  res.json({ id: req.params.id, text });
});

/* DELETE */
router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM todos WHERE id=?", [req.params.id]);
  res.sendStatus(204);
});

export default router;

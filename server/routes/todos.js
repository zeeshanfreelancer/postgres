const express = require("express");
const router = express.Router();
const pool = require("../db");

// GET all todos
router.get("/", async (req, res) => {
  try {
    const todos = await pool.query("SELECT * FROM todos ORDER BY id DESC");
    res.json(todos.rows);
  } catch (err) {
    console.error(err.message);
  }
});

// CREATE todo
router.post("/", async (req, res) => {
  try {
    const { text } = req.body;
    const newTodo = await pool.query(
      "INSERT INTO todos (text) VALUES ($1) RETURNING *",
      [text]
    );
    res.json(newTodo.rows[0]);
  } catch (err) {
    console.error(err.message);
  }
});

// UPDATE todo
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    await pool.query("UPDATE todos SET text=$1 WHERE id=$2", [text, id]);
    res.json("Updated");
  } catch (err) {
    console.error(err.message);
  }
});

// DELETE todo
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM todos WHERE id=$1", [id]);
    res.json("Deleted");
  } catch (err) {
    console.error(err.message);
  }
});

module.exports = router;
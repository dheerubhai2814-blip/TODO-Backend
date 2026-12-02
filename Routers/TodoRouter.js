const express = require("express");
const { addTodo, getTodos, deleteTodo, updateTodo } = require("../Controllers/TodoController");
const router = express.Router();

router.post("/", addTodo); // Add todo task

router.get("/", getTodos); // Get all todo tasks

router.delete("/:id", deleteTodo); // Delete todo task

router.patch("/:id", updateTodo); // Update todo task

module.exports = router;
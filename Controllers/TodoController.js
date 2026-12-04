const todo = require("../Models/TodoModel");

exports.addTodo = async (req, res) => {
    const { task,userId } = req.body;
    try {
        await todo.create({ task, userId });
        res.status(201).json({ message: "Todo added successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error adding todo", error });
    }
}

exports.getTodos = async (req, res) => {
    try {
        const allTodos = await todo.find({ userId: req.params.userId });
        res.status(200).json(allTodos);
    } catch (error) {
        res.status(500).json({ message: "Error fetching todos", error });
    }
}

exports.deleteTodo = async (req, res) => {
    try {
        await todo.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Todo deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting todo", error });
    }
}

exports.updateTodo = async (req, res) => {
    try {
        await todo.findByIdAndUpdate(req.params.id, req.body);
        res.status(200).json({ message: "Todo updated successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error updating todo", error });
    }
}

const Task = require('../models/Task');

// Get All Tasks
exports.getTasks = async (req, res) => {
    try {
        const { status } = req.query;
        let query = { userId: req.user };
        if (status) query.status = status;

        const tasks = await Task.find(query).sort({ createdAt: -1 });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Create Task
exports.createTask = async (req, res) => {
    try {
        const { title } = req.body;
        if (!title) return res.status(400).json({ msg: "Title is required" });

        const newTask = new Task({ userId: req.user, title });
        await newTask.save();
        res.json(newTask);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update Task
exports.updateTask = async (req, res) => {
    try {
        const { status } = req.body;
        const updatedTask = await Task.findOneAndUpdate(
            { _id: req.params.id, userId: req.user },
            { status },
            { new: true }
        );
        if (!updatedTask) return res.status(404).json({ msg: "Task not found" });
        res.json(updatedTask);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete Task
exports.deleteTask = async (req, res) => {
    try {
        const deletedTask = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user });
        if (!deletedTask) return res.status(404).json({ msg: "Task not found" });
        res.json({ msg: "Task deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
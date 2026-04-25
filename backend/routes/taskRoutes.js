const express = require("express");
const Task = require("../models/Task");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
  try {
    if (req.body.dependencies?.includes(req.body._id)) {
      return res.status(400).json({ message: "Task cannot depend on itself" });
    }

    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch {
    res.status(500).json({ message: "Task creation failed" });
  }
});

router.get("/:projectId", authMiddleware, async (req, res) => {
  try {
    const tasks = await Task.find({ projectId: req.params.projectId }).sort({
      createdAt: -1,
    });

    res.json(tasks);
  } catch {
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
});

router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const existingTask = await Task.findById(req.params.id);

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        versionNumber: existingTask.versionNumber + 1,
      },
      { new: true }
    );

    res.json(task);
  } catch {
    res.status(500).json({ message: "Task update failed" });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch {
    res.status(500).json({ message: "Task delete failed" });
  }
});

module.exports = router;
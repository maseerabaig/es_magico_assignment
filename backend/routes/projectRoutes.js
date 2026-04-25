const express = require("express");
const Project = require("../models/Project");
const Task = require("../models/Task");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
  try {
    const project = await Project.create({
      name: req.body.name,
      description: req.body.description,
      owner: req.user.id,
    });

    res.status(201).json(project);
  } catch {
    res.status(500).json({ message: "Project creation failed" });
  }
});

router.get("/", authMiddleware, async (req, res) => {
  try {
    const projects = await Project.find({ owner: req.user.id }).sort({
      createdAt: -1,
    });

    res.json(projects);
  } catch {
    res.status(500).json({ message: "Failed to fetch projects" });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await Task.deleteMany({ projectId: req.params.id });
    await Project.findByIdAndDelete(req.params.id);

    res.json({ message: "Project deleted" });
  } catch {
    res.status(500).json({ message: "Delete failed" });
  }
});

router.post("/:projectId/compute-execution", authMiddleware, async (req, res) => {
  try {
    const tasks = await Task.find({ projectId: req.params.projectId });

    const blockedTasks = tasks.filter(
      (task) => task.status === "Blocked" || task.status === "Failed"
    );

    const executableTasks = tasks
      .filter((task) => task.status !== "Blocked" && task.status !== "Failed")
      .sort((a, b) => {
        if (b.priority !== a.priority) return b.priority - a.priority;
        if (a.estimatedHours !== b.estimatedHours)
          return a.estimatedHours - b.estimatedHours;
        return new Date(a.createdAt) - new Date(b.createdAt);
      });

    res.json({
      executionOrder: executableTasks.map((task) => task.title),
      selectedTasks: executableTasks,
      blockedTasks,
      skippedTasks: [],
      note: "Basic execution logic implemented using priority and estimated hours.",
    });
  } catch {
    res.status(500).json({ message: "Execution plan failed" });
  }
});

router.post("/:projectId/simulate", authMiddleware, async (req, res) => {
  try {
    const { availableHours = 8 } = req.body;

    const tasks = await Task.find({
      projectId: req.params.projectId,
      status: { $nin: ["Blocked", "Failed", "Completed"] },
    }).sort({ priority: -1, estimatedHours: 1 });

    let usedHours = 0;
    const selectedTasks = [];
    const skippedTasks = [];

    for (let task of tasks) {
      if (usedHours + task.estimatedHours <= availableHours) {
        selectedTasks.push(task);
        usedHours += task.estimatedHours;
      } else {
        skippedTasks.push(task);
      }
    }

    res.json({
      availableHours,
      executionOrder: selectedTasks.map((task) => task.title),
      selectedTasks,
      skippedTasks,
      blockedTasks: [],
      totalPriorityScore: selectedTasks.reduce(
        (sum, task) => sum + task.priority,
        0
      ),
      note: "Basic simulation implemented based on available hours.",
    });
  } catch {
    res.status(500).json({ message: "Simulation failed" });
  }
});

module.exports = router;
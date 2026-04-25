const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    title: String,
    description: String,
    priority: {
      type: Number,
      default: 1,
    },
    estimatedHours: {
      type: Number,
      default: 1,
    },
    status: {
      type: String,
      enum: ["Pending", "Running", "Completed", "Failed", "Blocked"],
      default: "Pending",
    },
    dependencies: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Task",
      },
    ],
    resourceTag: String,
    maxRetries: {
      type: Number,
      default: 3,
    },
    retryCount: {
      type: Number,
      default: 0,
    },
    versionNumber: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);
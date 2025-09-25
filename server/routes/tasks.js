const express = require("express");
const Task = require("../models/Task");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

// @desc    Get all tasks
// @route   GET /api/tasks
// @access  Private
router.get("/", protect, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      priority,
      assignedTo,
      assignedBy,
      search,
    } = req.query;

    let query = {};

    // Filter by status
    if (status && status !== "all") query.status = status;

    // Filter by priority
    if (priority && priority !== "all") query.priority = priority;

    // Filter by assigned user
    if (assignedTo) {
      query.assignedTo = assignedTo;
    } else if (req.user.role !== "admin") {
      // Non-admin users can only see tasks assigned to them
      query.$or = [{ assignedTo: req.user.id }, { assignedBy: req.user.id }];
    }

    // Filter by assigner
    if (assignedBy) query.assignedBy = assignedBy;

    // Search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { tags: { $in: [new RegExp(search, "i")] } },
      ];
    }

    // Exclude archived tasks unless specifically requested
    if (req.query.includeArchived !== "true") {
      query.isArchived = false;
    }

    const tasks = await Task.find(query)
      .populate("assignedTo", "name email avatar")
      .populate("assignedBy", "name email avatar")
      .populate("comments.userId", "name avatar")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Task.countDocuments(query);

    res.json({
      success: true,
      count: tasks.length,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
      data: tasks,
    });
  } catch (error) {
    console.error("Get tasks error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
router.get("/:id", protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("assignedTo", "name email avatar department")
      .populate("assignedBy", "name email avatar")
      .populate("comments.userId", "name avatar");

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // Check if user has permission to view this task
    if (
      req.user.role !== "admin" &&
      task.assignedTo._id.toString() !== req.user.id &&
      task.assignedBy._id.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to view this task",
      });
    }

    res.json({
      success: true,
      data: task,
    });
  } catch (error) {
    console.error("Get task error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Create task
// @route   POST /api/tasks
// @access  Private
router.post("/", protect, async (req, res) => {
  try {
    const {
      title,
      description,
      assignedTo,
      priority,
      category,
      dueDate,
      estimatedHours,
      tags,
    } = req.body;

    const task = await Task.create({
      title,
      description,
      assignedTo,
      assignedBy: req.user.id,
      priority: priority || "medium",
      category: category || "General",
      dueDate: dueDate ? new Date(dueDate) : undefined,
      estimatedHours: estimatedHours || 0,
      tags: tags || [],
    });

    const populatedTask = await Task.findById(task._id)
      .populate("assignedTo", "name email avatar")
      .populate("assignedBy", "name email avatar");

    res.status(201).json({
      success: true,
      data: populatedTask,
    });
  } catch (error) {
    console.error("Create task error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
router.put("/:id", protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // Check permissions
    if (
      req.user.role !== "admin" &&
      task.assignedBy.toString() !== req.user.id &&
      task.assignedTo.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this task",
      });
    }

    // Handle status change to completed
    if (req.body.status === "done" && task.status !== "done") {
      req.body.completedDate = new Date();
    } else if (req.body.status !== "done" && task.status === "done") {
      req.body.completedDate = undefined;
    }

    // Convert dueDate if provided
    if (req.body.dueDate) {
      req.body.dueDate = new Date(req.body.dueDate);
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate("assignedTo", "name email avatar")
      .populate("assignedBy", "name email avatar")
      .populate("comments.userId", "name avatar");

    res.json({
      success: true,
      data: updatedTask,
    });
  } catch (error) {
    console.error("Update task error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
router.delete("/:id", protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // Only admin or task creator can delete
    if (
      req.user.role !== "admin" &&
      task.assignedBy.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this task",
      });
    }

    await Task.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error("Delete task error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Add comment to task
// @route   POST /api/tasks/:id/comment
// @access  Private
router.post("/:id/comment", protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // Check if user has permission to comment
    if (
      req.user.role !== "admin" &&
      task.assignedTo.toString() !== req.user.id &&
      task.assignedBy.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to comment on this task",
      });
    }

    const { content } = req.body;

    task.comments.push({
      userId: req.user.id,
      content,
    });

    await task.save();

    const populatedTask = await Task.findById(req.params.id).populate(
      "comments.userId",
      "name avatar"
    );

    const newComment =
      populatedTask.comments[populatedTask.comments.length - 1];

    res.status(201).json({
      success: true,
      data: newComment,
    });
  } catch (error) {
    console.error("Add comment error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Archive/Unarchive task
// @route   PUT /api/tasks/:id/archive
// @access  Private/Admin
router.put("/:id/archive", protect, authorize("admin"), async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    task.isArchived = !task.isArchived;
    await task.save();

    res.json({
      success: true,
      data: task,
    });
  } catch (error) {
    console.error("Archive task error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

module.exports = router;

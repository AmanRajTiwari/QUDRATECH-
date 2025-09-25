const express = require("express");
const Report = require("../models/Report");
const Attendance = require("../models/Attendance");
const Task = require("../models/Task");
const User = require("../models/User");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

// @desc    Get all reports
// @route   GET /api/reports
// @access  Private
router.get("/", protect, async (req, res) => {
  try {
    const { page = 1, limit = 10, type, status, userId } = req.query;

    let query = {};

    if (type && type !== "all") query.type = type;
    if (status && status !== "all") query.status = status;

    // Users can see their own reports or public reports
    if (req.user.role !== "admin") {
      query.$or = [
        { userId: req.user.id },
        { generatedBy: req.user.id },
        { isPublic: true },
        { sharedWith: req.user.id },
      ];
    }

    if (userId) query.userId = userId;

    const reports = await Report.find(query)
      .populate("userId", "name email")
      .populate("generatedBy", "name email")
      .populate("sharedWith", "name email")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Report.countDocuments(query);

    res.json({
      success: true,
      count: reports.length,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
      data: reports,
    });
  } catch (error) {
    console.error("Get reports error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Get single report
// @route   GET /api/reports/:id
// @access  Private
router.get("/:id", protect, async (req, res) => {
  try {
    const report = await Report.findById(req.params.id)
      .populate("userId", "name email")
      .populate("generatedBy", "name email")
      .populate("sharedWith", "name email");

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found",
      });
    }

    // Check permissions
    if (
      req.user.role !== "admin" &&
      report.userId._id.toString() !== req.user.id &&
      report.generatedBy._id.toString() !== req.user.id &&
      !report.isPublic &&
      !report.sharedWith.some((user) => user._id.toString() === req.user.id)
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to view this report",
      });
    }

    res.json({
      success: true,
      data: report,
    });
  } catch (error) {
    console.error("Get report error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Create attendance report
// @route   POST /api/reports/attendance
// @access  Private
router.post("/attendance", protect, async (req, res) => {
  try {
    const { userId, startDate, endDate, filters = {} } = req.body;

    // Check permissions
    if (req.user.role !== "admin" && userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to generate report for this user",
      });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    let query = {
      date: { $gte: start, $lte: end },
    };

    if (userId) query.userId = userId;

    const attendanceRecords = await Attendance.find(query)
      .populate("userId", "name email department")
      .sort({ date: 1 });

    // Generate report data
    const reportData = {
      totalDays: attendanceRecords.length,
      present: attendanceRecords.filter((a) => a.status === "present").length,
      absent: attendanceRecords.filter((a) => a.status === "absent").length,
      late: attendanceRecords.filter((a) => a.status === "late").length,
      "half-day": attendanceRecords.filter((a) => a.status === "half-day")
        .length,
      attendancePercentage:
        attendanceRecords.length > 0
          ? (
              (attendanceRecords.filter((a) => a.status === "present").length /
                attendanceRecords.length) *
              100
            ).toFixed(2)
          : 0,
      records: attendanceRecords,
    };

    const report = await Report.create({
      userId: userId || req.user.id,
      title: `Attendance Report - ${start.toDateString()} to ${end.toDateString()}`,
      type: "attendance",
      description: `Attendance summary for the period ${start.toDateString()} to ${end.toDateString()}`,
      data: reportData,
      dateRange: { startDate: start, endDate: end },
      filters,
      generatedBy: req.user.id,
    });

    res.status(201).json({
      success: true,
      data: report,
    });
  } catch (error) {
    console.error("Create attendance report error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Create task report
// @route   POST /api/reports/task
// @access  Private
router.post("/task", protect, async (req, res) => {
  try {
    const { userId, startDate, endDate, filters = {} } = req.body;

    // Check permissions
    if (req.user.role !== "admin" && userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to generate report for this user",
      });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    let query = {
      createdAt: { $gte: start, $lte: end },
    };

    if (userId) {
      query.$or = [{ assignedTo: userId }, { assignedBy: userId }];
    }

    const tasks = await Task.find(query)
      .populate("assignedTo", "name email")
      .populate("assignedBy", "name email")
      .sort({ createdAt: 1 });

    // Generate report data
    const reportData = {
      totalTasks: tasks.length,
      completed: tasks.filter((t) => t.status === "done").length,
      inProgress: tasks.filter((t) => t.status === "in-progress").length,
      todo: tasks.filter((t) => t.status === "todo").length,
      completionRate:
        tasks.length > 0
          ? (
              (tasks.filter((t) => t.status === "done").length / tasks.length) *
              100
            ).toFixed(2)
          : 0,
      tasksByPriority: {
        low: tasks.filter((t) => t.priority === "low").length,
        medium: tasks.filter((t) => t.priority === "medium").length,
        high: tasks.filter((t) => t.priority === "high").length,
        urgent: tasks.filter((t) => t.priority === "urgent").length,
      },
      tasks,
    };

    const report = await Report.create({
      userId: userId || req.user.id,
      title: `Task Report - ${start.toDateString()} to ${end.toDateString()}`,
      type: "task",
      description: `Task summary for the period ${start.toDateString()} to ${end.toDateString()}`,
      data: reportData,
      dateRange: { startDate: start, endDate: end },
      filters,
      generatedBy: req.user.id,
    });

    res.status(201).json({
      success: true,
      data: report,
    });
  } catch (error) {
    console.error("Create task report error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Update report
// @route   PUT /api/reports/:id
// @access  Private
router.put("/:id", protect, async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found",
      });
    }

    // Only admin or report creator can update
    if (
      req.user.role !== "admin" &&
      report.generatedBy.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this report",
      });
    }

    const updatedReport = await Report.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("userId", "name email")
      .populate("generatedBy", "name email")
      .populate("sharedWith", "name email");

    res.json({
      success: true,
      data: updatedReport,
    });
  } catch (error) {
    console.error("Update report error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Delete report
// @route   DELETE /api/reports/:id
// @access  Private
router.delete("/:id", protect, async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found",
      });
    }

    // Only admin or report creator can delete
    if (
      req.user.role !== "admin" &&
      report.generatedBy.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this report",
      });
    }

    await Report.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Report deleted successfully",
    });
  } catch (error) {
    console.error("Delete report error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

module.exports = router;

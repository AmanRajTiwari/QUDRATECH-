const express = require("express");
const Attendance = require("../models/Attendance");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

// @desc    Get all attendance records
// @route   GET /api/attendance
// @access  Private/Admin
router.get("/", protect, authorize("admin"), async (req, res) => {
  try {
    const { page = 1, limit = 10, userId, date, status } = req.query;

    let query = {};

    if (userId) query.userId = userId;
    if (date) query.date = new Date(date);
    if (status) query.status = status;

    const attendance = await Attendance.find(query)
      .populate("userId", "name email department")
      .populate("approvedBy", "name")
      .sort({ date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Attendance.countDocuments(query);

    res.json({
      success: true,
      count: attendance.length,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
      data: attendance,
    });
  } catch (error) {
    console.error("Get attendance error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Get user's attendance records
// @route   GET /api/attendance/my
// @access  Private
router.get("/my", protect, async (req, res) => {
  try {
    const { page = 1, limit = 10, month, year } = req.query;

    let query = { userId: req.user.id };

    if (month && year) {
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 1);
      query.date = { $gte: startDate, $lt: endDate };
    }

    const attendance = await Attendance.find(query)
      .sort({ date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Attendance.countDocuments(query);

    res.json({
      success: true,
      count: attendance.length,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
      data: attendance,
    });
  } catch (error) {
    console.error("Get my attendance error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Mark attendance
// @route   POST /api/attendance
// @access  Private
router.post("/", protect, async (req, res) => {
  try {
    const { date, status, checkInTime, checkOutTime, notes, location } =
      req.body;

    // Check if attendance already exists for this date
    const existingAttendance = await Attendance.findOne({
      userId: req.user.id,
      date: new Date(date),
    });

    if (existingAttendance) {
      return res.status(400).json({
        success: false,
        message: "Attendance already marked for this date",
      });
    }

    const attendance = await Attendance.create({
      userId: req.user.id,
      date: new Date(date),
      status,
      checkInTime: checkInTime ? new Date(checkInTime) : undefined,
      checkOutTime: checkOutTime ? new Date(checkOutTime) : undefined,
      notes,
      location: location || "Office",
    });

    res.status(201).json({
      success: true,
      data: attendance,
    });
  } catch (error) {
    console.error("Mark attendance error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Update attendance
// @route   PUT /api/attendance/:id
// @access  Private
router.put("/:id", protect, async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: "Attendance record not found",
      });
    }

    // Users can only update their own attendance or admins can update any
    if (
      attendance.userId.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this attendance record",
      });
    }

    const updatedAttendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    ).populate("userId", "name email");

    res.json({
      success: true,
      data: updatedAttendance,
    });
  } catch (error) {
    console.error("Update attendance error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Approve attendance
// @route   PUT /api/attendance/:id/approve
// @access  Private/Admin
router.put("/:id/approve", protect, authorize("admin"), async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: "Attendance record not found",
      });
    }

    attendance.isApproved = true;
    attendance.approvedBy = req.user.id;
    await attendance.save();

    res.json({
      success: true,
      data: attendance,
    });
  } catch (error) {
    console.error("Approve attendance error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Delete attendance
// @route   DELETE /api/attendance/:id
// @access  Private/Admin
router.delete("/:id", protect, authorize("admin"), async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: "Attendance record not found",
      });
    }

    await Attendance.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Attendance record deleted successfully",
    });
  } catch (error) {
    console.error("Delete attendance error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

module.exports = router;

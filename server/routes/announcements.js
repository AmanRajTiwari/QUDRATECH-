const express = require("express");
const Announcement = require("../models/Announcement");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

// @desc    Get all announcements
// @route   GET /api/announcements
// @access  Private
router.get("/", protect, async (req, res) => {
  try {
    const { page = 1, limit = 10, category, priority, published } = req.query;

    let query = {};

    if (category && category !== "all") query.category = category;
    if (priority && priority !== "all") query.priority = priority;

    // Only show published announcements unless user is admin
    if (req.user.role !== "admin") {
      query.isPublished = true;

      // Filter by target audience
      if (req.user.role === "employee") {
        query.$or = [
          { targetAudience: "all" },
          { targetAudience: "employees" },
          {
            targetAudience: "department",
            department: req.user.department,
          },
        ];
      } else if (req.user.role === "manager") {
        query.$or = [
          { targetAudience: "all" },
          { targetAudience: "employees" },
          { targetAudience: "managers" },
          {
            targetAudience: "department",
            department: req.user.department,
          },
        ];
      }
    } else if (published !== undefined) {
      query.isPublished = published === "true";
    }

    const announcements = await Announcement.find(query)
      .populate("author", "name email avatar")
      .populate("readBy.userId", "name")
      .populate("likes", "name")
      .populate("comments.userId", "name avatar")
      .sort({ isPinned: -1, publishDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Announcement.countDocuments(query);

    res.json({
      success: true,
      count: announcements.length,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
      data: announcements,
    });
  } catch (error) {
    console.error("Get announcements error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Get single announcement
// @route   GET /api/announcements/:id
// @access  Private
router.get("/:id", protect, async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id)
      .populate("author", "name email avatar")
      .populate("readBy.userId", "name")
      .populate("likes", "name")
      .populate("comments.userId", "name avatar");

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: "Announcement not found",
      });
    }

    // Check if user can view this announcement
    if (req.user.role !== "admin" && !announcement.isPublished) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to view this announcement",
      });
    }

    // Mark as read by current user if not already read
    const alreadyRead = announcement.readBy.some(
      (read) => read.userId.toString() === req.user.id
    );

    if (!alreadyRead) {
      announcement.readBy.push({ userId: req.user.id });
      await announcement.save();
    }

    res.json({
      success: true,
      data: announcement,
    });
  } catch (error) {
    console.error("Get announcement error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Create announcement
// @route   POST /api/announcements
// @access  Private/Admin
router.post("/", protect, authorize("admin"), async (req, res) => {
  try {
    const {
      title,
      content,
      priority,
      category,
      targetAudience,
      department,
      isPublished,
      publishDate,
      expiryDate,
      isPinned,
    } = req.body;

    const announcement = await Announcement.create({
      title,
      content,
      author: req.user.id,
      priority: priority || "medium",
      category: category || "general",
      targetAudience: targetAudience || "all",
      department,
      isPublished: isPublished || false,
      publishDate: publishDate ? new Date(publishDate) : Date.now(),
      expiryDate: expiryDate ? new Date(expiryDate) : undefined,
      isPinned: isPinned || false,
    });

    const populatedAnnouncement = await Announcement.findById(
      announcement._id
    ).populate("author", "name email avatar");

    res.status(201).json({
      success: true,
      data: populatedAnnouncement,
    });
  } catch (error) {
    console.error("Create announcement error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Update announcement
// @route   PUT /api/announcements/:id
// @access  Private/Admin
router.put("/:id", protect, authorize("admin"), async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: "Announcement not found",
      });
    }

    const updatedAnnouncement = await Announcement.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("author", "name email avatar")
      .populate("readBy.userId", "name")
      .populate("likes", "name")
      .populate("comments.userId", "name avatar");

    res.json({
      success: true,
      data: updatedAnnouncement,
    });
  } catch (error) {
    console.error("Update announcement error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Delete announcement
// @route   DELETE /api/announcements/:id
// @access  Private/Admin
router.delete("/:id", protect, authorize("admin"), async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: "Announcement not found",
      });
    }

    await Announcement.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Announcement deleted successfully",
    });
  } catch (error) {
    console.error("Delete announcement error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Like/Unlike announcement
// @route   PUT /api/announcements/:id/like
// @access  Private
router.put("/:id/like", protect, async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: "Announcement not found",
      });
    }

    const likeIndex = announcement.likes.indexOf(req.user.id);

    if (likeIndex > -1) {
      // Unlike
      announcement.likes.splice(likeIndex, 1);
    } else {
      // Like
      announcement.likes.push(req.user.id);
    }

    await announcement.save();

    res.json({
      success: true,
      likesCount: announcement.likes.length,
      isLiked: likeIndex === -1,
    });
  } catch (error) {
    console.error("Like announcement error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Add comment to announcement
// @route   POST /api/announcements/:id/comment
// @access  Private
router.post("/:id/comment", protect, async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: "Announcement not found",
      });
    }

    const { content } = req.body;

    announcement.comments.push({
      userId: req.user.id,
      content,
    });

    await announcement.save();

    const populatedAnnouncement = await Announcement.findById(
      req.params.id
    ).populate("comments.userId", "name avatar");

    const newComment =
      populatedAnnouncement.comments[populatedAnnouncement.comments.length - 1];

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

// @desc    Get announcement stats
// @route   GET /api/announcements/stats/overview
// @access  Private/Admin
router.get("/stats/overview", protect, authorize("admin"), async (req, res) => {
  try {
    const totalAnnouncements = await Announcement.countDocuments();
    const publishedAnnouncements = await Announcement.countDocuments({
      isPublished: true,
    });
    const draftAnnouncements = await Announcement.countDocuments({
      isPublished: false,
    });

    const announcementsByCategory = await Announcement.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
        },
      },
    ]);

    const announcementsByPriority = await Announcement.aggregate([
      {
        $group: {
          _id: "$priority",
          count: { $sum: 1 },
        },
      },
    ]);

    res.json({
      success: true,
      data: {
        total: totalAnnouncements,
        published: publishedAnnouncements,
        draft: draftAnnouncements,
        byCategory: announcementsByCategory,
        byPriority: announcementsByPriority,
      },
    });
  } catch (error) {
    console.error("Get announcement stats error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

module.exports = router;

const express = require("express");
const Discussion = require("../models/Discussion");
const { protect } = require("../middleware/auth");

const router = express.Router();

// @desc    Get all discussions
// @route   GET /api/discussions
// @access  Private
router.get("/", protect, async (req, res) => {
  try {
    const { page = 1, limit = 10, category, search, userId } = req.query;

    let query = {};

    if (category && category !== "all") query.category = category;
    if (userId) query.userId = userId;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
        { tags: { $in: [new RegExp(search, "i")] } },
      ];
    }

    const discussions = await Discussion.find(query)
      .populate("userId", "name email avatar")
      .populate("likes", "name")
      .populate("replies.userId", "name avatar")
      .sort({ isPinned: -1, createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Discussion.countDocuments(query);

    res.json({
      success: true,
      count: discussions.length,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
      data: discussions,
    });
  } catch (error) {
    console.error("Get discussions error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Get single discussion
// @route   GET /api/discussions/:id
// @access  Private
router.get("/:id", protect, async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id)
      .populate("userId", "name email avatar")
      .populate("likes", "name")
      .populate("replies.userId", "name avatar")
      .populate("replies.likes", "name");

    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: "Discussion not found",
      });
    }

    // Increment view count
    discussion.views += 1;
    await discussion.save();

    res.json({
      success: true,
      data: discussion,
    });
  } catch (error) {
    console.error("Get discussion error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Create discussion
// @route   POST /api/discussions
// @access  Private
router.post("/", protect, async (req, res) => {
  try {
    const { title, content, category, tags } = req.body;

    const discussion = await Discussion.create({
      userId: req.user.id,
      title,
      content,
      category: category || "general",
      tags: tags || [],
    });

    const populatedDiscussion = await Discussion.findById(
      discussion._id
    ).populate("userId", "name email avatar");

    res.status(201).json({
      success: true,
      data: populatedDiscussion,
    });
  } catch (error) {
    console.error("Create discussion error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Update discussion
// @route   PUT /api/discussions/:id
// @access  Private
router.put("/:id", protect, async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id);

    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: "Discussion not found",
      });
    }

    // Only author can update
    if (discussion.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this discussion",
      });
    }

    const updatedDiscussion = await Discussion.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("userId", "name email avatar")
      .populate("likes", "name")
      .populate("replies.userId", "name avatar");

    res.json({
      success: true,
      data: updatedDiscussion,
    });
  } catch (error) {
    console.error("Update discussion error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Delete discussion
// @route   DELETE /api/discussions/:id
// @access  Private
router.delete("/:id", protect, async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id);

    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: "Discussion not found",
      });
    }

    // Only author can delete
    if (discussion.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this discussion",
      });
    }

    await Discussion.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Discussion deleted successfully",
    });
  } catch (error) {
    console.error("Delete discussion error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Like/Unlike discussion
// @route   PUT /api/discussions/:id/like
// @access  Private
router.put("/:id/like", protect, async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id);

    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: "Discussion not found",
      });
    }

    const likeIndex = discussion.likes.indexOf(req.user.id);

    if (likeIndex > -1) {
      // Unlike
      discussion.likes.splice(likeIndex, 1);
    } else {
      // Like
      discussion.likes.push(req.user.id);
    }

    await discussion.save();

    res.json({
      success: true,
      likesCount: discussion.likes.length,
      isLiked: likeIndex === -1,
    });
  } catch (error) {
    console.error("Like discussion error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Add reply to discussion
// @route   POST /api/discussions/:id/reply
// @access  Private
router.post("/:id/reply", protect, async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id);

    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: "Discussion not found",
      });
    }

    if (discussion.isLocked) {
      return res.status(400).json({
        success: false,
        message: "This discussion is locked",
      });
    }

    const { content } = req.body;

    discussion.replies.push({
      userId: req.user.id,
      content,
      likes: [],
    });

    await discussion.save();

    const populatedDiscussion = await Discussion.findById(
      req.params.id
    ).populate("replies.userId", "name avatar");

    const newReply =
      populatedDiscussion.replies[populatedDiscussion.replies.length - 1];

    res.status(201).json({
      success: true,
      data: newReply,
    });
  } catch (error) {
    console.error("Add reply error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// @desc    Like/Unlike reply
// @route   PUT /api/discussions/:id/reply/:replyId/like
// @access  Private
router.put("/:id/reply/:replyId/like", protect, async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id);

    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: "Discussion not found",
      });
    }

    const reply = discussion.replies.id(req.params.replyId);

    if (!reply) {
      return res.status(404).json({
        success: false,
        message: "Reply not found",
      });
    }

    const likeIndex = reply.likes.indexOf(req.user.id);

    if (likeIndex > -1) {
      // Unlike
      reply.likes.splice(likeIndex, 1);
    } else {
      // Like
      reply.likes.push(req.user.id);
    }

    await discussion.save();

    res.json({
      success: true,
      likesCount: reply.likes.length,
      isLiked: likeIndex === -1,
    });
  } catch (error) {
    console.error("Like reply error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

module.exports = router;

const mongoose = require("mongoose");

const replySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    content: {
      type: String,
      required: [true, "Reply content is required"],
      maxlength: [1000, "Reply cannot be more than 1000 characters"],
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const discussionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Discussion title is required"],
      maxlength: [200, "Title cannot be more than 200 characters"],
    },
    content: {
      type: String,
      required: [true, "Discussion content is required"],
      maxlength: [2000, "Content cannot be more than 2000 characters"],
    },
    category: {
      type: String,
      enum: ["general", "project", "announcement", "help", "feedback"],
      default: "general",
    },
    tags: [
      {
        type: String,
        maxlength: [20, "Tag cannot be more than 20 characters"],
      },
    ],
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    replies: [replySchema],
    isPinned: {
      type: Boolean,
      default: false,
    },
    isLocked: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
discussionSchema.index({ category: 1, createdAt: -1 });
discussionSchema.index({ userId: 1 });

module.exports = mongoose.model("Discussion", discussionSchema);

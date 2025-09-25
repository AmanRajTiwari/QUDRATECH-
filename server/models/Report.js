const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Report title is required"],
      maxlength: [200, "Title cannot be more than 200 characters"],
    },
    type: {
      type: String,
      enum: ["attendance", "task", "performance", "activity", "custom"],
      required: true,
    },
    description: {
      type: String,
      maxlength: [1000, "Description cannot be more than 1000 characters"],
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    dateRange: {
      startDate: {
        type: Date,
        required: true,
      },
      endDate: {
        type: Date,
        required: true,
      },
    },
    filters: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    generatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    isPublic: {
      type: Boolean,
      default: false,
    },
    sharedWith: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    format: {
      type: String,
      enum: ["chart", "table", "summary"],
      default: "chart",
    },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
reportSchema.index({ type: 1, createdAt: -1 });
reportSchema.index({ userId: 1 });
reportSchema.index({ generatedBy: 1 });

module.exports = mongoose.model("Report", reportSchema);

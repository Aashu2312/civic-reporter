const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: {
    type: String,
    required: true,
    enum: [
      "roads",
      "water",
      "electricity",
      "waste",
      "safety",
      "infrastructure",
      "other",
    ],
  },
  location: {
    address: String,
    coordinates: { lat: Number, lng: Number },
  },
  voiceMessage: {
    type: String, // base-64 WebM/Opus string
    default: null,
  },
  voiceMessageDuration: {
    type: Number, // seconds
    default: null,
  },
  priority: {
    type: String,
    enum: ["low", "medium", "high", "critical"],
    default: "medium",
  },
  status: {
    type: String,
    enum: ["submitted", "acknowledged", "in_progress", "resolved", "rejected"],
    default: "submitted",
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  assignedDepartment: String,
  media: [
    {
      type: { type: String, enum: ["image", "video"] },
      filename: String,
      path: String,
      uploadedAt: { type: Date, default: Date.now },
    },
  ],
  statusHistory: [
    {
      status: String,
      updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      updatedAt: { type: Date, default: Date.now },
      comments: String,
    },
  ],
  upvotes: { type: Number, default: 0 },
  upvotedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  createdAt: { type: Date, default: Date.now },
  resolvedAt: Date,
});

module.exports = mongoose.model("Issue", issueSchema);

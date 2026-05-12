const express = require("express");
const Issue = require("../models/issue");
const authenticateToken = require("../middleware/auth");

const router = express.Router();

// ✅ Create a new issue
router.post("/", authenticateToken, async (req, res) => {
  try {
    const issue = new Issue({
      ...req.body,
      user: req.user.id, // store the user ID
    });

    await issue.save();
    res.status(201).json(issue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all issues (no location filtering now)
router.get("/", authenticateToken, async (req, res) => {
  try {
    const issues = await Issue.find()
      .populate("department")
      .populate("user", "name email");
    res.json(issues);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get single issue by ID
router.get("/:id", authenticateToken, async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id)
      .populate("department")
      .populate("user", "name email");
    if (!issue) return res.status(404).json({ message: "Issue not found" });
    res.json(issue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Update issue
router.put("/:id", authenticateToken, async (req, res) => {
  try {
    const issue = await Issue.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!issue) return res.status(404).json({ message: "Issue not found" });
    res.json(issue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete issue
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const issue = await Issue.findByIdAndDelete(req.params.id);
    if (!issue) return res.status(404).json({ message: "Issue not found" });
    res.json({ message: "Issue deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

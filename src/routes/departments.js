const express = require("express");
const Department = require("../models/department");
const authenticateToken = require("../middleware/auth");

const router = express.Router();

/**
 * 📌 Get all departments
 */
router.get("/", async (req, res) => {
  try {
    const departments = await Department.find().populate("head", "name email");
    res.json(departments);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching departments", error: error.message });
  }
});

/**
 * 📌 Get department by ID
 */
router.get("/:id", async (req, res) => {
  try {
    const department = await Department.findById(req.params.id).populate(
      "head",
      "name email"
    );
    if (!department)
      return res.status(404).json({ message: "Department not found" });
    res.json(department);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching department", error: error.message });
  }
});

/**
 * 📌 Create a new department (admin only)
 */
router.post("/", authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const { name, categories, contactEmail, contactPhone, head } = req.body;
    const department = new Department({
      name,
      categories,
      contactEmail,
      contactPhone,
      head,
    });
    await department.save();

    res
      .status(201)
      .json({ message: "Department created successfully", department });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating department", error: error.message });
  }
});

/**
 * 📌 Update a department (admin only)
 */
router.put("/:id", authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const updated = await Department.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("head", "name email");
    if (!updated)
      return res.status(404).json({ message: "Department not found" });

    res.json({
      message: "Department updated successfully",
      department: updated,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating department", error: error.message });
  }
});

/**
 * 📌 Delete a department (admin only)
 */
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const deleted = await Department.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "Department not found" });

    res.json({ message: "Department deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting department", error: error.message });
  }
});

module.exports = router;

const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  categories: [String],
  contactEmail: String,
  contactPhone: String,
  head: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});
const Department =
  mongoose.models.Department || mongoose.model("Department", departmentSchema);

module.exports = Department;

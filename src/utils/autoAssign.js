const Department = require('../models/Department');
const transporter = require('../config/email');

const autoAssignIssue = async (issue) => {
  try {
    const department = await Department.findOne({ categories: { $in: [issue.category] } }).populate('head');

    if (department) {
      issue.assignedDepartment = department.name;
      if (department.head) issue.assignedTo = department.head._id;

      if (department.contactEmail) {
        const mailOptions = {
          from: process.env.EMAIL_USER,
          to: department.contactEmail,
          subject: `New Issue Assigned: ${issue.title}`,
          html: `
            <h3>New Issue Assignment</h3>
            <p><strong>Title:</strong> ${issue.title}</p>
            <p><strong>Category:</strong> ${issue.category}</p>
            <p><strong>Priority:</strong> ${issue.priority}</p>
            <p><strong>Location:</strong> ${issue.location?.address || 'Not provided'}</p>
            <p><strong>Description:</strong> ${issue.description}</p>
            <p>Please log in to the admin portal to manage this issue.</p>
          `
        };
        await transporter.sendMail(mailOptions);
      }
    }
    return issue;
  } catch (error) {
    console.error('Auto-assignment error:', error);
    return issue;
  }
};

module.exports = autoAssignIssue;
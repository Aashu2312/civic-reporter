const Department = require('../models/Department');

const initializeData = async () => {
  try {
    const departmentCount = await Department.countDocuments();
    if (departmentCount === 0) {
      const defaultDepartments = [
        { name: 'Roads & Infrastructure', categories: ['roads', 'infrastructure'] },
        { name: 'Water & Sanitation', categories: ['water'] },
        { name: 'Electricity', categories: ['electricity'] },
        { name: 'Waste Management', categories: ['waste'] },
        { name: 'Public Safety', categories: ['safety'] },
        { name: 'General Services', categories: ['other'] }
      ];
      await Department.insertMany(defaultDepartments);
      console.log('✅ Default departments initialized');
    }
  } catch (error) {
    console.error('❌ Error initializing data:', error);
  }
};

module.exports = initializeData;
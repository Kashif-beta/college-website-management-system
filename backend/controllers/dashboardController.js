const Course = require('../models/Course');
const Faculty = require('../models/Faculty');
const Notice = require('../models/Notice');
const Admission = require('../models/Admission');

exports.getDashboardStats = async (req, res) => {
  try {
    const totalCourses = await Course.countDocuments();
    const totalFaculty = await Faculty.countDocuments();
    const totalNotices = await Notice.countDocuments();
    const totalAdmissions = await Admission.countDocuments();
    const pendingAdmissions = await Admission.countDocuments({ status: 'Pending' });
    
    const recentAdmissions = await Admission.find().sort({ createdAt: -1 }).limit(5);
    const recentNotices = await Notice.find().sort({ createdAt: -1 }).limit(5);

    res.json({
      stats: {
        totalCourses,
        totalFaculty,
        totalNotices,
        totalAdmissions,
        pendingAdmissions
      },
      recentAdmissions,
      recentNotices
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
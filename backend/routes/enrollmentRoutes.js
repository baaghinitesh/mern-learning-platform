const express = require('express');
const {
  enrollCourse,
  getMyEnrollments,
  getEnrollment,
  updateProgress,
  getAllEnrollments,
  getCourseEnrollments,
} = require('../controllers/enrollmentController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/:courseId', protect, authorize('student'), enrollCourse);
router.get('/my-courses', protect, authorize('student'), getMyEnrollments);
router.get('/admin/all', protect, authorize('admin'), getAllEnrollments);
router.get('/course/:courseId', protect, authorize('teacher', 'admin'), getCourseEnrollments);
router.get('/:id', protect, getEnrollment);
router.put('/:id/progress', protect, authorize('student'), updateProgress);

module.exports = router;

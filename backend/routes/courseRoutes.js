const express = require('express');
const {
  getAllCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  getInstructorCourses,
  addReview,
  getFeaturedCourses,
} = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/featured', getFeaturedCourses);
router.get('/instructor/mycourses', protect, authorize('teacher', 'admin'), getInstructorCourses);

router
  .route('/')
  .get(getAllCourses)
  .post(protect, authorize('teacher', 'admin'), createCourse);

router
  .route('/:id')
  .get(getCourse)
  .put(protect, authorize('teacher', 'admin'), updateCourse)
  .delete(protect, authorize('teacher', 'admin'), deleteCourse);

router.post('/:id/reviews', protect, authorize('student'), addReview);

module.exports = router;

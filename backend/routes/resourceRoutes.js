const express = require('express');
const {
  getAllResources,
  getResource,
  createResource,
  updateResource,
  deleteResource,
  getHierarchy,
  incrementDownload,
} = require('../controllers/resourceController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/hierarchy', getHierarchy);
router.post('/:id/download', protect, incrementDownload);

router
  .route('/')
  .get(getAllResources)
  .post(protect, authorize('teacher', 'admin'), createResource);

router
  .route('/:id')
  .get(getResource)
  .put(protect, authorize('teacher', 'admin'), updateResource)
  .delete(protect, authorize('teacher', 'admin'), deleteResource);

module.exports = router;

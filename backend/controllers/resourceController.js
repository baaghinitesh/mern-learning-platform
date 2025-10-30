const Resource = require('../models/Resource');

// @desc    Get all resources with filters
// @route   GET /api/resources
// @access  Public
exports.getAllResources = async (req, res) => {
  try {
    const { class: classLevel, subject, topic, resourceType, search } = req.query;
    
    let query = { isPublished: true };

    // Filter by class
    if (classLevel) {
      query.class = classLevel;
    }

    // Filter by subject
    if (subject) {
      query.subject = subject;
    }

    // Filter by topic
    if (topic) {
      query.topic = { $regex: topic, $options: 'i' };
    }

    // Filter by resource type
    if (resourceType) {
      query.resourceType = resourceType;
    }

    // Search by title or description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { topic: { $regex: search, $options: 'i' } },
      ];
    }

    const resources = await Resource.find(query)
      .populate('uploadedBy', 'name avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: resources.length,
      data: resources,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get resource by ID
// @route   GET /api/resources/:id
// @access  Public
exports.getResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id)
      .populate('uploadedBy', 'name avatar bio');

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found',
      });
    }

    // Increment views
    resource.views += 1;
    await resource.save();

    res.status(200).json({
      success: true,
      data: resource,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create new resource
// @route   POST /api/resources
// @access  Private (Admin, Teacher)
exports.createResource = async (req, res) => {
  try {
    req.body.uploadedBy = req.user._id;

    const resource = await Resource.create(req.body);

    res.status(201).json({
      success: true,
      data: resource,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update resource
// @route   PUT /api/resources/:id
// @access  Private (Admin, Teacher - own resources only)
exports.updateResource = async (req, res) => {
  try {
    let resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found',
      });
    }

    // Check ownership for teachers
    if (req.user.role === 'teacher' && resource.uploadedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this resource',
      });
    }

    resource = await Resource.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: resource,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete resource
// @route   DELETE /api/resources/:id
// @access  Private (Admin, Teacher - own resources only)
exports.deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found',
      });
    }

    // Check ownership for teachers
    if (req.user.role === 'teacher' && resource.uploadedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this resource',
      });
    }

    await Resource.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Resource deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get hierarchy (classes -> subjects -> topics)
// @route   GET /api/resources/hierarchy
// @access  Public
exports.getHierarchy = async (req, res) => {
  try {
    const hierarchy = await Resource.aggregate([
      { $match: { isPublished: true } },
      {
        $group: {
          _id: {
            class: '$class',
            subject: '$subject',
            topic: '$topic',
          },
          count: { $sum: 1 },
        },
      },
      {
        $group: {
          _id: { class: '$_id.class', subject: '$_id.subject' },
          topics: {
            $push: {
              topic: '$_id.topic',
              count: '$count',
            },
          },
        },
      },
      {
        $group: {
          _id: '$_id.class',
          subjects: {
            $push: {
              subject: '$_id.subject',
              topics: '$topics',
            },
          },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.status(200).json({
      success: true,
      data: hierarchy,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Increment download count
// @route   POST /api/resources/:id/download
// @access  Private
exports.incrementDownload = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found',
      });
    }

    resource.downloads += 1;
    await resource.save();

    res.status(200).json({
      success: true,
      data: resource,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

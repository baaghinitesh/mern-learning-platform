const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a resource title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
    },
    class: {
      type: String,
      required: [true, 'Please provide a class level'],
      enum: ['6', '7', '8', '9', '10', '11', '12', 'College', 'Professional'],
    },
    subject: {
      type: String,
      required: [true, 'Please provide a subject'],
      enum: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Hindi', 'Social Studies', 'Computer Science', 'Commerce', 'Economics', 'Other'],
    },
    topic: {
      type: String,
      required: [true, 'Please provide a topic'],
      trim: true,
    },
    resourceType: {
      type: String,
      required: [true, 'Please provide resource type'],
      enum: ['PDF', 'Document', 'Notes', 'Video', 'Link', 'Other'],
    },
    fileUrl: {
      type: String,
      default: '',
    },
    fileSize: {
      type: String,
      default: '',
    },
    thumbnail: {
      type: String,
      default: 'https://via.placeholder.com/300x200',
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isPremium: {
      type: Boolean,
      default: false,
    },
    downloads: {
      type: Number,
      default: 0,
    },
    views: {
      type: Number,
      default: 0,
    },
    tags: [{
      type: String,
    }],
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Create indexes for better search performance
resourceSchema.index({ class: 1, subject: 1, topic: 1 });
resourceSchema.index({ title: 'text', description: 'text', topic: 'text' });

module.exports = mongoose.model('Resource', resourceSchema);

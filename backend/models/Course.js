const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a course title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a course description'],
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      enum: ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science', 'Languages', 'Arts', 'Other'],
    },
    level: {
      type: String,
      required: [true, 'Please provide a level'],
      enum: ['Beginner', 'Intermediate', 'Advanced'],
    },
    class: {
      type: String,
      required: [true, 'Please provide a class level'],
      enum: ['6', '7', '8', '9', '10', '11', '12', 'College', 'Professional'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide a price'],
      default: 0,
    },
    originalPrice: {
      type: Number,
      default: 0,
    },
    thumbnail: {
      type: String,
      default: 'https://via.placeholder.com/400x225',
    },
    duration: {
      type: String,
      default: '',
    },
    language: {
      type: String,
      default: 'English',
    },
    requirements: [{
      type: String,
    }],
    whatYouWillLearn: [{
      type: String,
    }],
    curriculum: [{
      title: String,
      lectures: [{
        title: String,
        duration: String,
        videoUrl: String,
        isPreview: {
          type: Boolean,
          default: false,
        },
        resources: [{
          title: String,
          url: String,
          type: String, // pdf, doc, etc
        }],
      }],
    }],
    enrolledStudents: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    }],
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    numOfReviews: {
      type: Number,
      default: 0,
    },
    reviews: [{
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
      name: String,
      rating: Number,
      comment: String,
      createdAt: {
        type: Date,
        default: Date.now,
      },
    }],
    isPublished: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    tags: [{
      type: String,
    }],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Course', courseSchema);

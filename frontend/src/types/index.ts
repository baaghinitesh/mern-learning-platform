// ============================================
// User Types
// ============================================
export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  avatar: string;
  bio?: string;
  phoneNumber?: string;
  expertise?: string[];
  yearsOfExperience?: number;
  enrolledCourses?: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ============================================
// Course Types
// ============================================
export interface Instructor {
  _id: string;
  name: string;
  avatar: string;
  bio?: string;
  expertise?: string[];
  yearsOfExperience?: number;
}

export interface Lecture {
  _id?: string;
  title: string;
  duration: string;
  videoUrl: string;
  isPreview: boolean;
  resources: LectureResource[];
}

export interface LectureResource {
  title: string;
  url: string;
  type: string;
}

export interface CurriculumSection {
  _id?: string;
  title: string;
  lectures: Lecture[];
}

export interface Review {
  _id?: string;
  user: User | string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Course {
  _id: string;
  title: string;
  description: string;
  instructor: Instructor | string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  class: string;
  price: number;
  originalPrice?: number;
  thumbnail: string;
  duration: string;
  language: string;
  requirements: string[];
  whatYouWillLearn: string[];
  curriculum: CurriculumSection[];
  enrolledStudents: string[];
  rating: number;
  numOfReviews: number;
  reviews: Review[];
  isPublished: boolean;
  isFeatured: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

// ============================================
// Resource Types
// ============================================
export interface Resource {
  _id: string;
  title: string;
  description: string;
  class: string;
  subject: string;
  topic: string;
  resourceType: 'PDF' | 'Document' | 'Notes' | 'Video' | 'Link' | 'Other';
  fileUrl: string;
  fileSize: string;
  thumbnail: string;
  uploadedBy: User | string;
  isPremium: boolean;
  downloads: number;
  views: number;
  tags: string[];
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ResourceHierarchy {
  _id: string;
  subjects: {
    subject: string;
    topics: {
      topic: string;
      count: number;
    }[];
  }[];
}

// ============================================
// Enrollment Types
// ============================================
export interface Enrollment {
  _id: string;
  student: User | string;
  course: Course | string;
  status: 'active' | 'completed' | 'cancelled';
  progress: number;
  completedLectures: string[];
  purchasePrice: number;
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: string;
  transactionId: string;
  enrollmentDate: string;
  completionDate?: string;
  certificateIssued: boolean;
  createdAt: string;
  updatedAt: string;
}

// ============================================
// API Response Types
// ============================================
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  count?: number;
  message?: string;
  error?: string;
}

// ============================================
// Dashboard Stats Types
// ============================================
export interface DashboardStats {
  totalUsers: number;
  totalStudents: number;
  totalTeachers: number;
  totalCourses: number;
  totalEnrollments: number;
  totalResources: number;
  recentEnrollments: Enrollment[];
}

// ============================================
// Form Types
// ============================================
export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: 'student' | 'teacher';
}

export interface CourseFormData {
  title: string;
  description: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  class: string;
  price: number;
  originalPrice?: number;
  thumbnail: string;
  duration: string;
  language: string;
  requirements: string[];
  whatYouWillLearn: string[];
  curriculum: CurriculumSection[];
  tags: string[];
  isPublished: boolean;
  isFeatured: boolean;
}

export interface ResourceFormData {
  title: string;
  description: string;
  class: string;
  subject: string;
  topic: string;
  resourceType: 'PDF' | 'Document' | 'Notes' | 'Video' | 'Link' | 'Other';
  fileUrl: string;
  fileSize: string;
  thumbnail: string;
  isPremium: boolean;
  tags: string[];
  isPublished: boolean;
}

// ============================================
// Filter & Query Types
// ============================================
export interface CourseFilters {
  category?: string;
  level?: string;
  class?: string;
  search?: string;
  sort?: 'price-low' | 'price-high' | 'rating' | 'newest';
}

export interface ResourceFilters {
  class?: string;
  subject?: string;
  topic?: string;
  resourceType?: string;
  search?: string;
}

// ============================================
// Constants
// ============================================
export const COURSE_CATEGORIES = [
  'Mathematics',
  'Science',
  'English',
  'Social Studies',
  'Computer Science',
  'Languages',
  'Arts',
  'Other',
] as const;

export const COURSE_LEVELS = ['Beginner', 'Intermediate', 'Advanced'] as const;

export const CLASS_LEVELS = [
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  'College',
  'Professional',
] as const;

export const SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Hindi',
  'Social Studies',
  'Computer Science',
  'Commerce',
  'Economics',
  'Other',
] as const;

export const RESOURCE_TYPES = [
  'PDF',
  'Document',
  'Notes',
  'Video',
  'Link',
  'Other',
] as const;

export const USER_ROLES = ['student', 'teacher', 'admin'] as const;

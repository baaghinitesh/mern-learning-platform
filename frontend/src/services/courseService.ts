/**
 * Course Service
 * Handles all course-related API calls
 * Centralized location for course operations
 */

import api from '../utils/api';
import type { ApiResponse, Course, CourseFilters, CourseFormData } from '../types';

export const courseService = {
  /**
   * Get all courses with optional filters
   */
  async getAllCourses(filters?: CourseFilters): Promise<ApiResponse<Course[]>> {
    const params = new URLSearchParams();
    if (filters?.category) params.append('category', filters.category);
    if (filters?.level) params.append('level', filters.level);
    if (filters?.class) params.append('class', filters.class);
    if (filters?.search) params.append('search', filters.search);
    if (filters?.sort) params.append('sort', filters.sort);

    const response = await api.get(`/courses?${params.toString()}`);
    return response.data;
  },

  /**
   * Get featured courses
   */
  async getFeaturedCourses(): Promise<ApiResponse<Course[]>> {
    const response = await api.get('/courses/featured');
    return response.data;
  },

  /**
   * Get single course by ID
   */
  async getCourseById(id: string): Promise<ApiResponse<Course>> {
    const response = await api.get(`/courses/${id}`);
    return response.data;
  },

  /**
   * Create new course
   */
  async createCourse(data: Partial<CourseFormData>): Promise<ApiResponse<Course>> {
    const response = await api.post('/courses', data);
    return response.data;
  },

  /**
   * Update existing course
   */
  async updateCourse(id: string, data: Partial<CourseFormData>): Promise<ApiResponse<Course>> {
    const response = await api.put(`/courses/${id}`, data);
    return response.data;
  },

  /**
   * Delete course
   */
  async deleteCourse(id: string): Promise<ApiResponse<void>> {
    const response = await api.delete(`/courses/${id}`);
    return response.data;
  },

  /**
   * Get instructor's own courses
   */
  async getInstructorCourses(): Promise<ApiResponse<Course[]>> {
    const response = await api.get('/courses/instructor/mycourses');
    return response.data;
  },

  /**
   * Add review to course
   */
  async addReview(
    courseId: string,
    rating: number,
    comment: string
  ): Promise<ApiResponse<void>> {
    const response = await api.post(`/courses/${courseId}/reviews`, { rating, comment });
    return response.data;
  },
};

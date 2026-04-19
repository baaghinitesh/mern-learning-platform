/**
 * Enrollment Service
 * Handles all enrollment and course purchase operations
 * Manages student course progress tracking
 */

import api from '../utils/api';
import type { ApiResponse, Enrollment } from '../types';

export const enrollmentService = {
  /**
   * Enroll in a course
   */
  async enrollCourse(
    courseId: string,
    paymentMethod?: string,
    transactionId?: string
  ): Promise<ApiResponse<Enrollment>> {
    const response = await api.post(`/enrollments/${courseId}`, {
      paymentMethod,
      transactionId,
    });
    return response.data;
  },

  /**
   * Get student's enrolled courses
   */
  async getMyEnrollments(): Promise<ApiResponse<Enrollment[]>> {
    const response = await api.get('/enrollments/my-courses');
    return response.data;
  },

  /**
   * Get single enrollment
   */
  async getEnrollment(id: string): Promise<ApiResponse<Enrollment>> {
    const response = await api.get(`/enrollments/${id}`);
    return response.data;
  },

  /**
   * Update enrollment progress
   */
  async updateProgress(
    id: string,
    lectureId?: string,
    progress?: number
  ): Promise<ApiResponse<Enrollment>> {
    const response = await api.put(`/enrollments/${id}/progress`, {
      lectureId,
      progress,
    });
    return response.data;
  },

  /**
   * Get all enrollments (Admin only)
   */
  async getAllEnrollments(): Promise<ApiResponse<Enrollment[]>> {
    const response = await api.get('/enrollments/admin/all');
    return response.data;
  },

  /**
   * Get course enrollments (Teacher/Admin)
   */
  async getCourseEnrollments(courseId: string): Promise<ApiResponse<Enrollment[]>> {
    const response = await api.get(`/enrollments/course/${courseId}`);
    return response.data;
  },
};

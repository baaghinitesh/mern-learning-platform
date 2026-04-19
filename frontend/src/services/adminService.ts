/**
 * Admin Service
 * Handles all admin-related API calls
 * Provides administrative operations for user and course management
 */

import api from '../utils/api';
import type { ApiResponse, User, Course, DashboardStats } from '../types';

export const adminService = {
  /**
   * Get dashboard statistics
   */
  async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    const response = await api.get('/admin/stats');
    return response.data;
  },

  /**
   * Get all users
   */
  async getAllUsers(): Promise<ApiResponse<User[]>> {
    const response = await api.get('/admin/users');
    return response.data;
  },

  /**
   * Get user by ID
   */
  async getUserById(id: string): Promise<ApiResponse<User>> {
    const response = await api.get(`/admin/users/${id}`);
    return response.data;
  },

  /**
   * Update user
   */
  async updateUser(id: string, data: Partial<User>): Promise<ApiResponse<User>> {
    const response = await api.put(`/admin/users/${id}`, data);
    return response.data;
  },

  /**
   * Delete user
   */
  async deleteUser(id: string): Promise<ApiResponse<void>> {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  /**
   * Toggle user active status
   */
  async toggleUserActive(id: string): Promise<ApiResponse<User>> {
    const response = await api.put(`/admin/users/${id}/toggle-active`);
    return response.data;
  },

  /**
   * Get all courses (including unpublished)
   */
  async getAllCourses(): Promise<ApiResponse<Course[]>> {
    const response = await api.get('/admin/courses');
    return response.data;
  },

  /**
   * Toggle course featured status
   */
  async toggleCourseFeatured(id: string): Promise<ApiResponse<Course>> {
    const response = await api.put(`/admin/courses/${id}/toggle-featured`);
    return response.data;
  },
};

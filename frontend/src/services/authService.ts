/**
 * Authentication Service
 * Handles all authentication-related API calls
 * Provides a clean abstraction layer between components and API
 */

import api from '../utils/api';
import type { ApiResponse, User } from '../types';

export const authService = {
  /**
   * Login user with email and password
   */
  async login(email: string, password: string): Promise<ApiResponse<User & { token: string }>> {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  /**
   * Register new user
   */
  async register(
    name: string,
    email: string,
    password: string,
    role: string
  ): Promise<ApiResponse<User & { token: string }>> {
    const response = await api.post('/auth/register', { name, email, password, role });
    return response.data;
  },

  /**
   * Get current user profile
   */
  async getProfile(): Promise<ApiResponse<User>> {
    const response = await api.get('/auth/me');
    return response.data;
  },

  /**
   * Update user profile
   */
  async updateProfile(data: Partial<User>): Promise<ApiResponse<User>> {
    const response = await api.put('/auth/updateprofile', data);
    return response.data;
  },

  /**
   * Update password
   */
  async updatePassword(
    currentPassword: string,
    newPassword: string
  ): Promise<ApiResponse<{ token: string }>> {
    const response = await api.put('/auth/updatepassword', {
      currentPassword,
      newPassword,
    });
    return response.data;
  },
};

/**
 * Resource Service
 * Handles all learning resource-related API calls
 * Manages hierarchical resource structure
 */

import api from '../utils/api';
import type { ApiResponse, Resource, ResourceFilters, ResourceFormData, ResourceHierarchy } from '../types';

export const resourceService = {
  /**
   * Get all resources with optional filters
   */
  async getAllResources(filters?: ResourceFilters): Promise<ApiResponse<Resource[]>> {
    const params = new URLSearchParams();
    if (filters?.class) params.append('class', filters.class);
    if (filters?.subject) params.append('subject', filters.subject);
    if (filters?.topic) params.append('topic', filters.topic);
    if (filters?.resourceType) params.append('resourceType', filters.resourceType);
    if (filters?.search) params.append('search', filters.search);

    const response = await api.get(`/resources?${params.toString()}`);
    return response.data;
  },

  /**
   * Get resource hierarchy (classes → subjects → topics)
   */
  async getHierarchy(): Promise<ApiResponse<ResourceHierarchy[]>> {
    const response = await api.get('/resources/hierarchy');
    return response.data;
  },

  /**
   * Get single resource by ID
   */
  async getResourceById(id: string): Promise<ApiResponse<Resource>> {
    const response = await api.get(`/resources/${id}`);
    return response.data;
  },

  /**
   * Create new resource
   */
  async createResource(data: Partial<ResourceFormData>): Promise<ApiResponse<Resource>> {
    const response = await api.post('/resources', data);
    return response.data;
  },

  /**
   * Update existing resource
   */
  async updateResource(id: string, data: Partial<ResourceFormData>): Promise<ApiResponse<Resource>> {
    const response = await api.put(`/resources/${id}`, data);
    return response.data;
  },

  /**
   * Delete resource
   */
  async deleteResource(id: string): Promise<ApiResponse<void>> {
    const response = await api.delete(`/resources/${id}`);
    return response.data;
  },

  /**
   * Increment download count
   */
  async incrementDownload(id: string): Promise<ApiResponse<Resource>> {
    const response = await api.post(`/resources/${id}/download`);
    return response.data;
  },
};

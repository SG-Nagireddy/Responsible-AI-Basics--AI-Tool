import { apiClient } from './client';
import { Roadmap, ApiResponse } from '@types';

export const roadmapService = {
  async generateRoadmap(userId: string, options: {
    targetRole: string;
    duration: number;
    durationUnit: string;
  }): Promise<ApiResponse<Roadmap>> {
    return apiClient.post<Roadmap>('/roadmap/generate', {
      userId,
      ...options,
    });
  },

  async getRoadmap(userId: string): Promise<ApiResponse<Roadmap>> {
    return apiClient.get<Roadmap>(`/roadmap/${userId}`);
  },

  async updateTask(roadmapId: string, taskId: string, data: {
    completed: boolean;
    completedAt?: string;
  }): Promise<ApiResponse<Roadmap>> {
    return apiClient.put<Roadmap>(
      `/roadmap/${roadmapId}/task/${taskId}`,
      data
    );
  },

  async getRoadmapProgress(userId: string): Promise<ApiResponse<{
    totalTasks: number;
    completedTasks: number;
    progressPercentage: number;
  }>> {
    return apiClient.get(
      `/roadmap/${userId}/progress`
    );
  },
};

import { apiClient } from './client';
import { JobRecommendation, ApiResponse } from '@types';

interface RecommendationResponse {
  totalRecommendations: number;
  recommendations: JobRecommendation[];
}

interface RecommendationFilters {
  location?: string;
  salaryMin?: number;
  experienceLevel?: string;
}

export const jobsService = {
  async getRecommendations(userId: string, options?: {
    limit?: number;
    filters?: RecommendationFilters;
    useMockData?: boolean;
  }): Promise<ApiResponse<RecommendationResponse>> {
    return apiClient.post<RecommendationResponse>('/jobs/recommend', {
      userId,
      ...options,
    });
  },

  async getRecommendation(jobId: string): Promise<ApiResponse<JobRecommendation>> {
    return apiClient.get<JobRecommendation>(`/jobs/recommend/${jobId}`);
  },

  async getAllRecommendations(userId: string): Promise<ApiResponse<RecommendationResponse>> {
    return apiClient.get<RecommendationResponse>(`/jobs/recommendations/${userId}`);
  },

  async saveRecommendation(userId: string, jobId: string): Promise<ApiResponse<void>> {
    return apiClient.post<void>(`/jobs/save`, {
      userId,
      jobId,
    });
  },

  async removeRecommendation(userId: string, jobId: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`/jobs/save/${userId}/${jobId}`);
  },
};

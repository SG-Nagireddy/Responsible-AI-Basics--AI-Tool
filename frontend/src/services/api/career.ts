import { apiClient } from './client';
import { CareerAnalysis, ApiResponse } from '@types';

export const careerService = {
  async analyzeProfile(userId: string, options?: {
    includeSkillGaps?: boolean;
    useMockData?: boolean;
  }): Promise<ApiResponse<CareerAnalysis>> {
    return apiClient.post<CareerAnalysis>('/career/analyze', {
      userId,
      ...options,
    });
  },

  async getAnalysis(userId: string): Promise<ApiResponse<CareerAnalysis>> {
    return apiClient.get<CareerAnalysis>(`/career/${userId}`);
  },

  async updateAnalysis(userId: string, analysis: Partial<CareerAnalysis>): Promise<ApiResponse<CareerAnalysis>> {
    return apiClient.put<CareerAnalysis>(`/career/${userId}`, analysis);
  },
};

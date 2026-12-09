import { apiClient } from './client';
import { Profile, ApiResponse } from '@types';

export const profileService = {
  async createProfile(profile: Profile): Promise<ApiResponse<Profile>> {
    return apiClient.post<Profile>('/profile', profile);
  },

  async getProfile(userId: string): Promise<ApiResponse<Profile>> {
    return apiClient.get<Profile>(`/profile/${userId}`);
  },

  async updateProfile(userId: string, profile: Partial<Profile>): Promise<ApiResponse<Profile>> {
    return apiClient.put<Profile>(`/profile/${userId}`, profile);
  },

  async deleteProfile(userId: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`/profile/${userId}`);
  },
};

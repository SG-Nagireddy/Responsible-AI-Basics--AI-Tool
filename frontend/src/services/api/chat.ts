import { apiClient } from './client';
import { ChatMessage, ChatConversation, ApiResponse } from '@types';

interface ChatResponse {
  conversationId: string;
  messageId: string;
  userMessage: string;
  aiResponse: string;
  disclaimer: string;
  timestamp: string;
}

export const chatService = {
  async sendMessage(userId: string, message: string, conversationId?: string): Promise<ApiResponse<ChatResponse>> {
    return apiClient.post<ChatResponse>('/chat', {
      userId,
      message,
      conversationId,
    });
  },

  async getConversation(conversationId: string, options?: {
    limit?: number;
    offset?: number;
  }): Promise<ApiResponse<ChatConversation>> {
    const params = new URLSearchParams();
    if (options?.limit) params.append('limit', options.limit.toString());
    if (options?.offset) params.append('offset', options.offset.toString());
    
    const queryString = params.toString();
    const endpoint = queryString ? `/chat/${conversationId}?${queryString}` : `/chat/${conversationId}`;
    
    return apiClient.get<ChatConversation>(endpoint);
  },

  async deleteConversation(conversationId: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`/chat/${conversationId}`);
  },

  async listConversations(userId: string): Promise<ApiResponse<ChatConversation[]>> {
    return apiClient.get<ChatConversation[]>(`/chat/user/${userId}`);
  },
};

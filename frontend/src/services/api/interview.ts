import { apiClient } from './client';
import { InterviewSession, InterviewQuestion, ApiResponse } from '@types';

interface InterviewFeedback {
  score: number;
  scoreOutOf: number;
  strengths: string[];
  areasForImprovement: string[];
  suggestions: string[];
}

interface GenerateInterviewResponse {
  id: string;
  userId: string;
  targetRole: string;
  questions: InterviewQuestion[];
  disclaimer: string;
  practiceGuide: string;
}

export const interviewService = {
  async generateQuestions(userId: string, options: {
    targetRole: string;
    companyType?: string;
    questionCount?: number;
  }): Promise<ApiResponse<GenerateInterviewResponse>> {
    return apiClient.post<GenerateInterviewResponse>(
      '/interview/generate',
      {
        userId,
        ...options,
      }
    );
  },

  async evaluateAnswer(questionId: string, userAnswer: string): Promise<ApiResponse<InterviewFeedback>> {
    return apiClient.post<InterviewFeedback>(
      '/interview/evaluate',
      {
        questionId,
        userAnswer,
      }
    );
  },

  async getSavedSession(sessionId: string): Promise<ApiResponse<GenerateInterviewResponse>> {
    return apiClient.get<GenerateInterviewResponse>(`/interview/${sessionId}`);
  },

  async saveFeedback(sessionId: string, questionId: string, feedback: {
    score: number;
    notes: string;
  }): Promise<ApiResponse<void>> {
    return apiClient.post<void>(
      `/interview/${sessionId}/feedback`,
      {
        questionId,
        ...feedback,
      }
    );
  },
};

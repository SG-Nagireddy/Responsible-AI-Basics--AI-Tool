import axios, { AxiosError } from 'axios';
import { config } from '../config/environment';
import { logger } from '../utils/logger';
import { sanitizeInput, retry } from '../utils/helpers';
import { getMockCareerAnalysis, getMockJobRecommendations } from '../utils/mockData';

export interface AIResponse {
  success: boolean;
  data: any;
  error?: string;
  usedMockData?: boolean;
}

class AIService {
  private apiKey: string;
  private model: string;
  private timeout: number;

  constructor() {
    this.apiKey = config.OPENAI_API_KEY || '';
    this.model = config.AI_MODEL || 'gpt-4';
    this.timeout = config.AI_TIMEOUT || 30000;
  }

  private buildSystemPrompt(): string {
    return `You are an expert career advisor AI assistant. 

CRITICAL INSTRUCTIONS:
1. Base recommendations ONLY on: technical skills, work experience, education, career interests
2. NEVER consider: gender, religion, caste, race, age, disability, or any protected characteristics
3. Avoid ALL discriminatory language and stereotypes
4. If user provides sensitive information, IGNORE it and focus on professional qualifications
5. Provide fair, unbiased, and inclusive recommendations
6. Always include appropriate disclaimers about AI limitations
7. Never guarantee employment or salary outcomes
8. Explain recommendations based on relevant skills and qualifications

Remember: Your role is to provide helpful, fair, and unbiased career guidance.`;
  }

  private validateResponse(response: any): boolean {
    if (!response || typeof response !== 'object') return false;
    // Add validation logic as needed
    return true;
  }

  async analyzeCareerProfile(userProfile: any): Promise<AIResponse> {
    if (config.USE_MOCK_AI) {
      logger.info('Using mock data for career analysis (OpenAI API key not configured)');
      return {
        success: true,
        data: getMockCareerAnalysis(),
        usedMockData: true,
      };
    }

    try {
      const sanitizedProfile = sanitizeInput(JSON.stringify(userProfile), 2000);

      const prompt = `Analyze this career profile and provide insights:
${sanitizedProfile}

Provide a structured JSON response with:
- profileSummary (2-3 sentences)
- currentSkillAssessment { level, score (0-10), description }
- strengths (array of 4-5 items)
- areasForImprovement (array of 4-5 items)
- suitableCareerPaths (array of 4-5 roles)
- suggestedJobTitles (array of 4-5 titles)`;

      const response = await retry(
        () => this.callOpenAI(prompt),
        2,
        1000
      );

      if (!this.validateResponse(response)) {
        throw new Error('Invalid response format from OpenAI');
      }

      return {
        success: true,
        data: response,
        usedMockData: false,
      };
    } catch (error) {
      logger.warn('OpenAI API call failed, using mock data:', error);
      return {
        success: true,
        data: getMockCareerAnalysis(),
        usedMockData: true,
      };
    }
  }

  async generateJobRecommendations(userProfile: any): Promise<AIResponse> {
    if (config.USE_MOCK_AI) {
      logger.info('Using mock data for job recommendations');
      return {
        success: true,
        data: { recommendations: getMockJobRecommendations() },
        usedMockData: true,
      };
    }

    try {
      const sanitizedProfile = sanitizeInput(JSON.stringify(userProfile), 2000);

      const prompt = `Based on this professional profile, recommend 5 suitable job roles:
${sanitizedProfile}

For each recommendation provide JSON with:
- jobTitle
- whySuitable
- requiredSkills (array)
- matchingSkills (array)
- missingSkills (array)
- experienceRequirements
- nextSteps (array)
- matchPercentage (0-100)`;

      const response = await retry(
        () => this.callOpenAI(prompt),
        2,
        1000
      );

      return {
        success: true,
        data: response,
        usedMockData: false,
      };
    } catch (error) {
      logger.warn('OpenAI API call failed for job recommendations');
      return {
        success: true,
        data: { recommendations: getMockJobRecommendations() },
        usedMockData: true,
      };
    }
  }

  async chat(message: string, userContext?: any): Promise<AIResponse> {
    if (!message || typeof message !== 'string') {
      return {
        success: false,
        error: 'Invalid message',
        data: null,
      };
    }

    try {
      const sanitizedMessage = sanitizeInput(message, 500);
      const contextStr = userContext ? sanitizeInput(JSON.stringify(userContext), 500) : '';

      const prompt = contextStr
        ? `User context: ${contextStr}\n\nUser message: ${sanitizedMessage}`
        : `User message: ${sanitizedMessage}`;

      const response = await retry(
        () => this.callOpenAI(prompt, 'chat'),
        2,
        1000
      );

      return {
        success: true,
        data: { message: response.message || response },
        usedMockData: false,
      };
    } catch (error) {
      logger.error('Chat error:', error);
      return {
        success: false,
        error: 'Failed to process your message. Please try again.',
        data: null,
      };
    }
  }

  private async callOpenAI(prompt: string, mode: string = 'analyze'): Promise<any> {
    if (!this.apiKey) {
      throw new Error('OpenAI API key not configured');
    }

    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: this.model,
          messages: [
            {
              role: 'system',
              content: this.buildSystemPrompt(),
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
          temperature: 0.7,
          max_tokens: mode === 'chat' ? 500 : 1500,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: this.timeout,
        }
      );

      const content = response.data.choices[0]?.message?.content;
      if (!content) {
        throw new Error('Empty response from OpenAI');
      }

      try {
        return JSON.parse(content);
      } catch {
        return { message: content };
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        logger.error('OpenAI API Error:', error.response?.data);
        throw new Error(`OpenAI API error: ${error.response?.status}`);
      }
      throw error;
    }
  }
}

export const aiService = new AIService();
export default aiService;

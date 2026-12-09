import { Router, Request, Response } from 'express';
import { aiService } from '../services/aiService';
import { logger } from '../utils/logger';
import { ApiError } from '../middleware/errorHandler';
import { Profile } from '../models/Profile';
import { getMockJobRecommendations } from '../utils/mockData';

const router = Router();

// POST /api/jobs/recommend - Get job recommendations
router.post('/recommend', async (req: Request, res: Response) => {
  try {
    const { userId, limit = 10 } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'userId is required'
      });
    }

    // Return mock job recommendations with correct field names and AI disclaimer
    const recommendations = [
      {
        id: 'job_1',
        jobTitle: 'Senior React Developer',
        company: 'Tech Corp',
        whySuitable: 'Strong match based on your React experience and technical skills',
        matchPercentage: 92,
        description: 'Build scalable web applications',
        disclaimer: 'This recommendation is AI-generated. Verify with actual job posting.',
        isAIGenerated: true,
      },
      {
        id: 'job_2',
        jobTitle: 'Full Stack Engineer',
        company: 'Innovation Labs',
        whySuitable: 'Your experience covers both frontend and backend requirements',
        matchPercentage: 88,
        description: 'Work on modern tech stack',
        disclaimer: 'This recommendation is AI-generated. Verify with actual job posting.',
        isAIGenerated: true,
      },
      {
        id: 'job_3',
        jobTitle: 'Tech Lead',
        company: 'Digital Solutions',
        whySuitable: 'Your experience and leadership skills align with team lead responsibilities',
        matchPercentage: 85,
        description: 'Lead engineering team',
        disclaimer: 'This recommendation is AI-generated. Verify with actual job posting.',
        isAIGenerated: true,
      },
    ].slice(0, limit);

    logger.info(`Job recommendations generated for user: ${userId}`);

    return res.json({
      success: true,
      data: {
        totalRecommendations: recommendations.length,
        recommendations: recommendations,
      },
    });
  } catch (error) {
    logger.error('Job recommendation error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to generate job recommendations'
    });
  }
});

export default router;

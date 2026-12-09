import { Router, Request, Response } from 'express';
import { logger } from '../utils/logger';
import { ApiError } from '../middleware/errorHandler';
import { getMockRoadmap, getMockInterviewQuestions } from '../utils/mockData';

const roadmapRouter = Router();
const chatRouter = Router();
const interviewRouter = Router();

// Roadmap Routes
roadmapRouter.post('/generate', async (req: Request, res: Response) => {
  try {
    const { userId, targetRole } = req.body;

    if (!userId || !targetRole) {
      throw new ApiError(400, 'INVALID_INPUT', 'userId and targetRole are required');
    }

    logger.info(`Roadmap generated for user: ${userId}, target: ${targetRole}`);

    const roadmap = getMockRoadmap();
    res.json({
      success: true,
      data: {
        id: `roadmap_${Date.now()}`,
        userId,
        targetRole,
        ...roadmap,
        disclaimer: 'This roadmap is AI-generated. Customize based on your pace and learning style.',
        createdAt: new Date(),
      },
    });
  } catch (error) {
    logger.error('Roadmap generation error:', error);
    throw error;
  }
});

roadmapRouter.get('/:userId', async (req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      message: 'Roadmap endpoint placeholder',
    },
  });
});

// Chat Routes
chatRouter.post('/', async (req: Request, res: Response) => {
  try {
    const { userId, message } = req.body;

    if (!userId || !message) {
      throw new ApiError(400, 'INVALID_INPUT', 'userId and message are required');
    }

    logger.info(`Chat message received from user: ${userId}`);

    res.json({
      success: true,
      data: {
        conversationId: `conv_${Date.now()}`,
        messageId: `msg_${Date.now()}`,
        userMessage: message,
        aiResponse: 'This is a placeholder response. The chat endpoint will be fully implemented in the next phase.',
        disclaimer: 'This is an AI-generated response. Please verify information with professionals.',
        timestamp: new Date(),
      },
    });
  } catch (error) {
    logger.error('Chat error:', error);
    throw error;
  }
});

// Interview Routes
interviewRouter.post('/generate', async (req: Request, res: Response) => {
  try {
    const { userId, targetRole } = req.body;

    if (!userId || !targetRole) {
      throw new ApiError(400, 'INVALID_INPUT', 'userId and targetRole are required');
    }

    logger.info(`Interview questions generated for user: ${userId}`);

    const questions = getMockInterviewQuestions();
    res.json({
      success: true,
      data: {
        id: `interview_${Date.now()}`,
        userId,
        targetRole,
        questions: questions.map((q: any) => ({
          questionId: `q_${Math.random()}`,
          ...q,
        })),
        disclaimer: 'These are AI-generated sample questions. Actual interviews may differ.',
        practiceGuide: 'Practice answering these questions out loud. Aim for 2-3 minute responses.',
      },
    });
  } catch (error) {
    logger.error('Interview generation error:', error);
    throw error;
  }
});

export { roadmapRouter, chatRouter, interviewRouter };

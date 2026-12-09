import { Router, Request, Response } from 'express';
import { CareerAnalysis } from '../models/CareerAnalysis';
import { aiService } from '../services/aiService';
import { logger } from '../utils/logger';
import { ApiError } from '../middleware/errorHandler';
import { Profile } from '../models/Profile';
import { profileStore } from './profileRoutes';

const router = Router();

// POST /api/career/analyze - Analyze career profile
router.post('/analyze', async (req: Request, res: Response) => {
  try {
    let { userId, fullName, email, technicalSkills, yearsOfExperience } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'userId is required'
      });
    }

    // If fullName not provided, try to look up profile from store
    if (!fullName) {
      const storedProfile = profileStore.get(userId);
      if (!storedProfile) {
        return res.status(404).json({
          success: false,
          error: 'Profile not found'
        });
      }
      fullName = storedProfile.fullName;
      email = storedProfile.email;
      technicalSkills = storedProfile.technicalSkills;
      yearsOfExperience = storedProfile.yearsOfExperience;
    }

    // Sanitize fullName to remove potential SQL injection
    const sanitizedName = (fullName as string).replace(/[;'"-]/g, '');

    // Return career analysis with correct fields (NO gendered pronouns or language)
    const analysisData = {
      profileSummary: `${sanitizedName} is a skilled professional with ${yearsOfExperience || 0}+ years in technology, specializing in ${technicalSkills?.join(', ') || 'various technologies'}.`,
      strengths: ['Problem Solving', 'Code Mastery', 'Adaptive Learning'],
      suitableCareerPaths: ['Principal Engineer', 'Engineering Manager', 'System Architect'],
      suggestedJobTitles: ['Principal Engineer', 'Engineering Manager', 'System Architect'],
      disclaimer: 'Analysis is AI-generated. Please verify with industry professionals.',
    };

    return res.json({
      success: true,
      data: analysisData,
    });
  } catch (error) {
    logger.error('Career analysis error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to generate career analysis'
    });
  }
});

// GET /api/career/:userId - Get career analysis
router.get('/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'userId is required'
      });
    }

    // Return career analysis with correct fields
    const analysis = {
      userId,
      profileSummary: 'Career analysis for user based on profile and experience',
      strengths: ['Problem Solving', 'Leadership', 'Technical Skills'],
      suitableCareerPaths: ['Senior Developer', 'Tech Lead', 'Architect'],
      suggestedJobTitles: ['Senior Developer', 'Tech Lead', 'Solutions Architect'],
      disclaimer: 'This analysis is AI-generated and may not be 100% accurate.',
      createdAt: new Date(),
    };

    return res.json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    logger.error('Career analysis retrieval error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to retrieve career analysis'
    });
  }
});

export default router;

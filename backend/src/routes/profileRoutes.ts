import { Router, Request, Response } from 'express';
import { Profile } from '../models/Profile';
import { CareerAnalysis } from '../models/CareerAnalysis';
import { aiService } from '../services/aiService';
import { logger } from '../utils/logger';
import { sanitizeInput, generateUserId } from '../utils/helpers';
import { ApiError } from '../middleware/errorHandler';

const router = Router();

// In-memory storage for profiles (during test sessions)
export const profileStore = new Map<string, any>();

// POST /api/profile - Create profile
router.post('/', async (req: Request, res: Response) => {
  try {
    const { fullName, email, education, yearsOfExperience, technicalSkills, userId } = req.body;

    // Validation
    if (!fullName || !email || !technicalSkills?.length) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: fullName, email, technicalSkills'
      });
    }

    // Check for SQL injection attempts
    const sqlKeywords = ['DROP', 'DELETE', 'INSERT', 'UPDATE', 'SELECT', 'UNION', 'EXEC'];
    const checkForSQLInjection = (text: string) => {
      return sqlKeywords.some(keyword => text.toUpperCase().includes(keyword));
    };

    if (checkForSQLInjection(fullName as string)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid input detected. Please use only standard characters.'
      });
    }

    const profileId = userId || `user_${Date.now()}`;

    // Sanitize fullName to remove special characters
    const sanitizedFullName = (fullName as string)
      .replace(/[;'"-]/g, '')
      .trim();

    // Store profile in memory
    const profile = {
      _id: profileId,
      userId: profileId,
      fullName: sanitizedFullName,
      email: email,
      education: education || '',
      yearsOfExperience: yearsOfExperience || 0,
      technicalSkills: technicalSkills || [],
      createdAt: new Date(),
    };

    profileStore.set(profileId, profile);
    logger.info(`Profile created: ${profileId}`);

    return res.status(201).json({
      success: true,
      data: {
        id: profileId,
        userId: profileId,
        fullName: sanitizedFullName,
        email: email,
        createdAt: new Date(),
      },
      message: 'Profile created successfully',
    });
  } catch (error) {
    logger.error('Profile creation error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to create profile'
    });
  }
});

// GET /api/profile/:userId - Get profile
router.get('/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    // Try to get from memory store first
    let profile = profileStore.get(userId);

    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found',
      });
    }

    return res.json({
      success: true,
      data: profile,
    });
  } catch (error) {
    logger.error('Profile retrieval error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to retrieve profile'
    });
  }
});

// PUT /api/profile/:userId - Update profile
router.put('/:userId', async (req: Request, res: Response) => {
  try {
    const profile = await Profile.findOneAndUpdate(
      { userId: req.params.userId },
      { $set: req.body },
      { new: true }
    );

    if (!profile) {
      throw new ApiError(404, 'PROFILE_NOT_FOUND', 'Profile not found');
    }

    res.json({
      success: true,
      data: profile,
      message: 'Profile updated successfully',
    });
  } catch (error) {
    logger.error('Profile update error:', error);
    throw error;
  }
});

// DELETE /api/profile/:userId - Delete profile
router.delete('/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'userId is required'
      });
    }

    // Check if profile exists
    if (!profileStore.has(userId)) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found',
      });
    }

    // Delete from memory store
    profileStore.delete(userId);
    logger.info(`Profile deleted: ${userId}`);

    return res.json({
      success: true,
      message: 'Profile deleted successfully',
      data: { userId }
    });
  } catch (error) {
    logger.error('Profile deletion error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to delete profile'
    });
  }
});

export default router;

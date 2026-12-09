import { test, expect } from '@playwright/test';
import { testProfiles } from '../fixtures/test-data';

test.describe('API Tests - Profile Endpoints', () => {
  const apiUrl = process.env.API_URL || 'http://localhost:5000/api';
  let testUserId: string;

  test.beforeEach(async () => {
    testUserId = `test_user_${Date.now()}`;
  });

  test('POST /profile - should create profile with valid data', async ({ request }) => {
    const profile = {
      ...testProfiles[0],
      email: `test_${Date.now()}@example.com`,
      userId: testUserId,
    };

    const response = await request.post(`${apiUrl}/profile`, {
      data: profile,
    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);
    
    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.data).toHaveProperty('id');
  });

  test('GET /profile/:userId - should retrieve created profile', async ({ request }) => {
    // First create a profile
    const profile = {
      ...testProfiles[0],
      email: `test_${Date.now()}@example.com`,
    };

    await request.post(`${apiUrl}/profile`, {
      data: { ...profile, userId: testUserId },
    });

    // Then retrieve it
    const response = await request.get(`${apiUrl}/profile/${testUserId}`);
    
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.data.fullName).toBe(profile.fullName);
  });

  test('POST /profile - should reject profile without email', async ({ request }) => {
    const profile = {
      fullName: 'Test User',
      education: 'CS',
      yearsOfExperience: 5,
      technicalSkills: ['React'],
      userId: testUserId,
    };

    const response = await request.post(`${apiUrl}/profile`, {
      data: profile,
    });

    expect(response.status()).toBe(400);
  });

  test('POST /profile - should reject profile without technical skills', async ({ request }) => {
    const profile = {
      fullName: 'Test User',
      email: `test_${Date.now()}@example.com`,
      education: 'CS',
      yearsOfExperience: 5,
      technicalSkills: [],
      userId: testUserId,
    };

    const response = await request.post(`${apiUrl}/profile`, {
      data: profile,
    });

    expect(response.status()).toBe(400);
  });

  test('DELETE /profile/:userId - should delete profile', async ({ request }) => {
    // Create profile first
    const profile = {
      ...testProfiles[0],
      email: `test_${Date.now()}@example.com`,
    };

    await request.post(`${apiUrl}/profile`, {
      data: { ...profile, userId: testUserId },
    });

    // Delete it
    const deleteResponse = await request.delete(`${apiUrl}/profile/${testUserId}`);
    expect(deleteResponse.ok()).toBeTruthy();

    // Verify it's deleted
    const getResponse = await request.get(`${apiUrl}/profile/${testUserId}`);
    expect(getResponse.status()).toBe(404);
  });
});

test.describe('API Tests - Career Analysis Endpoints', () => {
  const apiUrl = process.env.API_URL || 'http://localhost:5000/api';
  let testUserId: string;

  test.beforeEach(async () => {
    testUserId = `test_user_${Date.now()}`;
  });

  test('POST /career/analyze - should generate career analysis', async ({ request }) => {
    const profile = {
      ...testProfiles[0],
      email: `test_${Date.now()}@example.com`,
    };

    // Create profile
    await request.post(`${apiUrl}/profile`, {
      data: { ...profile, userId: testUserId },
    });

    // Generate analysis
    const response = await request.post(`${apiUrl}/career/analyze`, {
      data: { userId: testUserId },
    });

    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.data).toHaveProperty('profileSummary');
    expect(data.data).toHaveProperty('strengths');
    expect(data.data).toHaveProperty('disclaimer');
  });

  test('GET /career/:userId - should retrieve career analysis', async ({ request }) => {
    const profile = {
      ...testProfiles[0],
      email: `test_${Date.now()}@example.com`,
    };

    // Create profile and generate analysis
    await request.post(`${apiUrl}/profile`, {
      data: { ...profile, userId: testUserId },
    });

    await request.post(`${apiUrl}/career/analyze`, {
      data: { userId: testUserId },
    });

    // Retrieve analysis
    const response = await request.get(`${apiUrl}/career/${testUserId}`);
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.data).toHaveProperty('profileSummary');
  });

  test('POST /career/analyze - should fail without profile', async ({ request }) => {
    const response = await request.post(`${apiUrl}/career/analyze`, {
      data: { userId: 'nonexistent_user' },
    });

    expect(response.status()).toBe(404);
  });
});

test.describe('API Tests - Jobs Recommendation Endpoints', () => {
  const apiUrl = process.env.API_URL || 'http://localhost:5000/api';
  let testUserId: string;

  test.beforeEach(async () => {
    testUserId = `test_user_${Date.now()}`;
  });

  test('POST /jobs/recommend - should return job recommendations', async ({ request }) => {
    const profile = {
      ...testProfiles[0],
      email: `test_${Date.now()}@example.com`,
    };

    // Create profile
    await request.post(`${apiUrl}/profile`, {
      data: { ...profile, userId: testUserId },
    });

    // Get recommendations
    const response = await request.post(`${apiUrl}/jobs/recommend`, {
      data: { userId: testUserId, limit: 5 },
    });

    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.data.recommendations).toBeInstanceOf(Array);
    expect(data.data.recommendations.length).toBeGreaterThan(0);

    // Check each recommendation has required fields
    for (const rec of data.data.recommendations) {
      expect(rec).toHaveProperty('jobTitle');
      expect(rec).toHaveProperty('whySuitable');
      expect(rec).toHaveProperty('matchPercentage');
      expect(rec).toHaveProperty('disclaimer');
      expect(rec.isAIGenerated).toBe(true);
    }
  });
});

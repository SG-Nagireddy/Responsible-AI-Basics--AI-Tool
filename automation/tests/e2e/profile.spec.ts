import { test, expect } from '@playwright/test';
import { ProfilePage, DashboardPage } from '../pages/AppPages';
import { testProfiles, generateTestEmail } from '../fixtures/test-data';

test.describe('Profile E2E Tests', () => {
  let profilePage: ProfilePage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    profilePage = new ProfilePage(page);
    dashboardPage = new DashboardPage(page);
    await profilePage.navigateToProfile();
  });

  test('should successfully create a career profile with valid data', async () => {
    const profile = testProfiles[0];
    
    await profilePage.fillFullName(profile.fullName);
    await profilePage.fillEmail(generateTestEmail());
    await profilePage.fillEducation(profile.education);
    await profilePage.fillExperience(profile.yearsOfExperience.toString());
    await profilePage.fillCurrentRole(profile.currentJobRole);

    // Add skills
    for (const skill of profile.technicalSkills.slice(0, 2)) {
      await profilePage.addTechnicalSkill(skill);
    }

    await profilePage.submitProfile();

    // Verify success message
    const isSuccess = await profilePage.isProfileCreatedMessageVisible();
    expect(isSuccess).toBeTruthy();
  });

  test('should show error when email is missing', async () => {
    const profile = testProfiles[0];
    
    await profilePage.fillFullName(profile.fullName);
    await profilePage.fillEducation(profile.education);
    await profilePage.fillExperience(profile.yearsOfExperience.toString());

    await profilePage.submitProfile();

    const errorMsg = await profilePage.getErrorMessage();
    expect(errorMsg).toBeTruthy();
  });

  test('should show error for invalid email format', async () => {
    await profilePage.fillFullName('Test User');
    await profilePage.fillEmail('invalid-email');
    await profilePage.fillEducation('CS');
    await profilePage.fillExperience('5');

    const emailInput = profilePage.page.locator('input[name="email"]');
    const hasError = await emailInput.evaluate((el: HTMLInputElement) => {
      return el.hasAttribute('aria-invalid') || el.classList.contains('error');
    });

    expect(hasError).toBeTruthy();
  });

  test('should show error for negative experience', async () => {
    await profilePage.fillFullName('Test User');
    await profilePage.fillEmail(generateTestEmail());
    await profilePage.fillExperience('-5');

    await profilePage.submitProfile();

    const errorMsg = await profilePage.getErrorMessage();
    expect(errorMsg).toBeTruthy();
  });

  test('should display privacy notice on profile form', async ({ page }) => {
    const privacyNotice = page.locator('text=Privacy Notice');
    expect(privacyNotice).toBeVisible();
  });

  test('should display AI disclaimer on profile page', async ({ page }) => {
    const disclaimer = page.locator('text=AI-Generated Content');
    expect(disclaimer).toBeVisible();
  });
});

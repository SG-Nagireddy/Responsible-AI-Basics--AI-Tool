import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProfilePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigateToProfile(): Promise<void> {
    await this.navigate('/profile');
    // Wait for the form to be visible
    const formTitle = this.page.locator(':text("Create Your Career Profile")');
    await formTitle.waitFor({ state: 'visible', timeout: 10000 });
  }

  async fillFullName(name: string): Promise<void> {
    const input = this.page.locator('input[name="fullName"]');
    await input.waitFor({ state: 'visible', timeout: 5000 });
    await input.fill(name);
  }

  async fillEmail(email: string): Promise<void> {
    const input = this.page.locator('input[name="email"]');
    await input.waitFor({ state: 'visible', timeout: 5000 });
    await input.fill(email);
  }

  async fillEducation(education: string): Promise<void> {
    const input = this.page.locator('input[name="education"]');
    await input.waitFor({ state: 'visible', timeout: 5000 });
    await input.fill(education);
  }

  async fillExperience(years: string): Promise<void> {
    const input = this.page.locator('input[name="yearsOfExperience"]');
    await input.waitFor({ state: 'visible', timeout: 5000 });
    await input.fill(years);
  }

  async fillCurrentRole(role: string): Promise<void> {
    const input = this.page.locator('input[name="currentJobRole"]');
    await input.waitFor({ state: 'visible', timeout: 5000 });
    await input.fill(role);
  }

  async addTechnicalSkill(skill: string): Promise<void> {
    // MUI renders the text as a label; the placeholder is only "e.g., React, Node.js"
    await this.page.getByLabel('Add a technical skill').fill(skill);
    await this.page.getByRole('button', { name: 'Add' }).first().click();
    await this.page.locator('.MuiChip-label', { hasText: skill }).waitFor({ state: 'visible', timeout: 5000 });
  }

  async addSoftSkill(skill: string): Promise<void> {
    const skillInput = 'input[placeholder*="soft skill"]';
    await this.fillInput(skillInput, skill);
    await this.page.click('button:has-text("Add"):near(' + skillInput + ')');
    await this.page.waitForTimeout(500);
  }

  async submitProfile(): Promise<void> {
    // No network-idle wait: the success banner is replaced by a redirect after 2s
    await this.page.locator('button[type="submit"]').click();
  }

  async isProfileCreatedMessageVisible(): Promise<boolean> {
    try {
      // Look for the success message text
      const element = this.page.locator(':text("Profile created successfully")');
      await element.waitFor({ state: 'visible', timeout: 10000 });
      return true;
    } catch {
      // Try alternate message
      try {
        const altElement = this.page.locator(':text("Redirecting to dashboard")');
        await altElement.waitFor({ state: 'visible', timeout: 5000 });
        return true;
      } catch {
        return false;
      }
    }
  }

  async getErrorMessage(): Promise<string> {
    const errorElement = this.page.locator('[role="alert"]').first();
    return errorElement.textContent({ timeout: 2000 }).catch(() => '');
  }
}

export class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigateToDashboard(): Promise<void> {
    await this.navigate('/dashboard');
  }

  async waitForCareerSummary(): Promise<void> {
    await this.waitForElement('text=Career Profile Summary');
  }

  async getCareerSummary(): Promise<string> {
    return this.getText('text=Career Profile Summary');
  }

  async getSkillLevel(): Promise<string> {
    return this.getText('text=Level:');
  }

  async getStrengths(): Promise<string[]> {
    const strengths = await this.page.locator('text=✓ Your Strengths + ul li').allTextContents();
    return strengths;
  }

  async viewJobRecommendations(): Promise<void> {
    await this.click('button:has-text("View Job Recommendations")');
    await this.page.waitForLoadState('networkidle');
  }

  async viewLearningRoadmap(): Promise<void> {
    await this.click('button:has-text("View Learning Roadmap")');
    await this.page.waitForLoadState('networkidle');
  }

  async chatWithAI(): Promise<void> {
    await this.click('button:has-text("Chat with AI")');
    await this.page.waitForLoadState('networkidle');
  }
}

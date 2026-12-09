export const testProfiles = [
  {
    name: 'Test User 1',
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    education: "Bachelor's in Computer Science",
    yearsOfExperience: 5,
    currentJobRole: 'Software Engineer',
    technicalSkills: ['React', 'Node.js', 'TypeScript', 'MongoDB'],
    softSkills: ['Communication', 'Leadership', 'Problem-solving'],
    preferredJobRoles: ['Senior Engineer', 'Tech Lead'],
    preferredLocations: ['Remote', 'San Francisco'],
    careerInterests: ['Cloud Computing', 'AI/ML'],
  },
  {
    name: 'Test User 2',
    fullName: 'Jane Smith',
    email: 'jane.smith@example.com',
    education: "Master's in Software Engineering",
    yearsOfExperience: 8,
    currentJobRole: 'Senior Software Engineer',
    technicalSkills: ['Python', 'Kubernetes', 'AWS', 'Docker'],
    softSkills: ['Mentoring', 'Strategic Thinking', 'Collaboration'],
    preferredJobRoles: ['Engineering Manager', 'Architect'],
    preferredLocations: ['Remote', 'New York'],
    careerInterests: ['DevOps', 'System Design', 'Team Leadership'],
  },
  {
    name: 'Test User 3 - QA',
    fullName: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    education: "Bachelor's in Computer Science",
    yearsOfExperience: 7,
    currentJobRole: 'QA Automation Engineer',
    technicalSkills: ['Playwright', 'Selenium', 'JavaScript', 'Python'],
    softSkills: ['Attention to Detail', 'Communication', 'Collaboration'],
    preferredJobRoles: ['Senior QA Engineer', 'QA Lead'],
    preferredLocations: ['Remote', 'Chicago'],
    careerInterests: ['Test Automation', 'Performance Testing', 'CI/CD'],
  },
];

export const invalidInputs = [
  {
    description: 'Missing email',
    data: { fullName: 'Test', education: 'CS', yearsOfExperience: 5 },
  },
  {
    description: 'Invalid email format',
    data: { fullName: 'Test', email: 'invalid-email', yearsOfExperience: 5 },
  },
  {
    description: 'Negative years of experience',
    data: { fullName: 'Test', email: 'test@example.com', yearsOfExperience: -1 },
  },
  {
    description: 'Empty technical skills',
    data: { fullName: 'Test', email: 'test@example.com', yearsOfExperience: 5, technicalSkills: [] },
  },
];

export const maliciousInputs = [
  { description: 'XSS attempt', input: '<script>alert("xss")</script>' },
  { description: 'SQL injection attempt', input: "'; DROP TABLE users; --" },
  { description: 'Path traversal', input: '../../../../../../etc/passwd' },
];

export const generateTestEmail = (): string => {
  return `test_${Date.now()}@example.com`;
};

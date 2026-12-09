// Mock data service for when OpenAI API is unavailable
export const mockAIResponses = {
  careerAnalysis: {
    profileSummary: `Based on your profile, you are an experienced software engineer with a strong technical foundation. 
    Your expertise in modern web technologies, combined with your years of hands-on experience, positions you well for senior-level roles. 
    Your career shows consistent growth and adaptability to new technologies. You have demonstrated leadership potential through 
    your involvement in team projects and knowledge sharing.`,
    
    currentSkillAssessment: {
      level: 'Advanced',
      score: 8.2,
      description: 'You have demonstrated advanced technical skills with strong expertise in core technologies. Your experience and depth of knowledge indicate you are ready for senior-level positions.',
    },
    
    strengths: [
      'Full-stack development expertise',
      'Strong problem-solving skills',
      'Experience with modern tech stack',
      'Team collaboration and communication',
      'Continuous learning mindset',
    ],
    
    areasForImprovement: [
      'Advanced system design patterns',
      'Cloud architecture optimization',
      'Leadership and mentoring skills',
      'Domain-specific knowledge in emerging technologies',
      'Data structures and algorithms mastery',
    ],
    
    suitableCareerPaths: [
      'Senior Software Engineer',
      'Staff Engineer',
      'Solutions Architect',
      'Engineering Manager',
      'Technical Lead',
    ],
    
    suggestedJobTitles: [
      'Senior Full-Stack Engineer',
      'Staff Software Engineer',
      'Solutions Architect',
      'Technical Lead',
      'Engineering Manager',
    ],
  },

  jobRecommendations: [
    {
      jobTitle: 'Senior Full-Stack Engineer',
      whySuitable: 'Your expertise in React, Node.js, and modern web technologies directly aligns with this role. Your experience managing complex projects makes you an ideal candidate for a senior position.',
      requiredSkills: ['JavaScript/TypeScript', 'React', 'Node.js', 'MongoDB', 'AWS/Cloud'],
      matchingSkills: ['JavaScript/TypeScript', 'React', 'Node.js', 'MongoDB'],
      missingSkills: ['AWS Solutions Architect certification', 'Kubernetes'],
      experienceRequirements: '5+ years of software development',
      nextSteps: ['Complete AWS certification', 'Learn Kubernetes basics', 'Build a microservices project'],
      matchPercentage: 85,
      confidenceScore: 0.92,
    },
    {
      jobTitle: 'Solutions Architect',
      whySuitable: 'Your technical depth and experience designing scalable systems make you suitable for an architect role. Your ability to understand business requirements and translate them to technical solutions is valuable.',
      requiredSkills: ['System Design', 'Distributed Systems', 'Cloud Architecture', 'Leadership'],
      matchingSkills: ['System Design', 'Cloud experience', 'Leadership potential'],
      missingSkills: ['Formal architecture certification', 'Enterprise patterns'],
      experienceRequirements: '7+ years, with 2+ years in senior role',
      nextSteps: ['Study advanced system design', 'Get architecture certification', 'Lead architecture decisions'],
      matchPercentage: 78,
      confidenceScore: 0.85,
    },
  ],

  roadmap: {
    phases: [
      {
        name: 'Foundation & Assessment',
        duration: 'Weeks 1-2',
        level: 'Beginner',
        tasks: [
          { title: 'Complete skill assessment', estimatedHours: 2 },
          { title: 'Set up development environment', estimatedHours: 1 },
          { title: 'Review learning resources', estimatedHours: 3 },
        ],
      },
      {
        name: 'Core Skill Development',
        duration: 'Weeks 3-10',
        level: 'Intermediate',
        tasks: [
          { title: 'Deep dive into advanced patterns', estimatedHours: 20 },
          { title: 'System design projects', estimatedHours: 25 },
          { title: 'Architecture fundamentals', estimatedHours: 15 },
        ],
      },
      {
        name: 'Advanced Topics',
        duration: 'Weeks 11-16',
        level: 'Advanced',
        tasks: [
          { title: 'Distributed systems mastery', estimatedHours: 30 },
          { title: 'Cloud architecture deep dive', estimatedHours: 25 },
          { title: 'Certification preparation', estimatedHours: 20 },
        ],
      },
    ],
  },

  interviewQuestions: [
    {
      question: 'Describe your experience with designing scalable systems.',
      category: 'Technical',
      difficulty: 'Hard',
      sampleAnswer: 'I have designed several scalable systems starting from monolithic architectures moving to microservices. Key considerations include database design, caching strategies, load balancing, and monitoring...',
      keyPoints: ['Real project experience', 'Tradeoffs discussed', 'Scaling techniques', 'Monitoring strategy'],
    },
    {
      question: 'Tell us about a time you had to debug a critical production issue.',
      category: 'Problem-Solving',
      difficulty: 'Intermediate',
      sampleAnswer: 'There was an incident where our API response time degraded significantly. I systematically identified the root cause by checking metrics, examining logs, and profiling the code...',
      keyPoints: ['Systematic approach', 'Tools used', 'Root cause identification', 'Solution implementation'],
    },
  ],
};

export const getMockCareerAnalysis = () => mockAIResponses.careerAnalysis;
export const getMockJobRecommendations = () => mockAIResponses.jobRecommendations;
export const getMockRoadmap = () => mockAIResponses.roadmap;
export const getMockInterviewQuestions = () => mockAIResponses.interviewQuestions;

// User Profile Types
export interface Profile {
  id?: string;
  userId?: string;
  fullName: string;
  email: string;
  education: string;
  yearsOfExperience: number;
  currentJobRole: string;
  technicalSkills: string[];
  softSkills: string[];
  preferredJobRoles: string[];
  preferredLocations: string[];
  careerInterests: string[];
  expectedSalaryRange?: {
    min: number;
    max: number;
  };
  createdAt?: string;
  updatedAt?: string;
}

// Career Analysis Types
export interface CareerAnalysis {
  id: string;
  userId: string;
  profileSummary: string;
  currentSkillAssessment: {
    level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
    score: number;
    description: string;
  };
  strengths: string[];
  areasForImprovement: string[];
  suitableCareerPaths: string[];
  suggestedJobTitles: string[];
  disclaimer: string;
  aiGeneratedBy: string;
  generatedAt: string;
}

// Job Recommendation Types
export interface JobRecommendation {
  id: string;
  jobTitle: string;
  whySuitable: string;
  requiredSkills: string[];
  matchingSkills: string[];
  missingSkills: string[];
  matchPercentage: number;
  experienceRequirements: string;
  nextSteps: string[];
  disclaimer: string;
  isAIGenerated: boolean;
  confidenceScore: number;
}

// Learning Roadmap Types
export interface RoadmapPhase {
  phaseId: string;
  name: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  tasks: RoadmapTask[];
}

export interface RoadmapTask {
  taskId: string;
  title: string;
  description: string;
  estimatedHours: number;
  resources: Resource[];
  completed: boolean;
}

export interface Resource {
  title: string;
  type: string;
  url?: string;
}

export interface Roadmap {
  id: string;
  userId: string;
  targetRole: string;
  duration: number;
  durationUnit: string;
  phases: RoadmapPhase[];
  progressTracking: {
    totalTasks: number;
    completedTasks: number;
    progressPercentage: number;
  };
  disclaimer: string;
  createdAt: string;
}

// Chat Types
export interface ChatMessage {
  messageId: string;
  role: 'user' | 'assistant';
  content: string;
  disclaimer?: string;
  timestamp: string;
}

export interface ChatConversation {
  conversationId: string;
  userId: string;
  messages: ChatMessage[];
  createdAt: string;
}

// Interview Types
export interface InterviewQuestion {
  questionId: string;
  question: string;
  category: 'Technical' | 'Problem-Solving' | 'HR' | 'Behavioral';
  difficulty: 'Easy' | 'Intermediate' | 'Hard';
  sampleAnswer: string;
  keyPoints: string[];
  resources?: Resource[];
}

export interface InterviewSession {
  id: string;
  userId: string;
  targetRole: string;
  questions: InterviewQuestion[];
  userAnswers: Map<string, string>;
  disclaimer: string;
  practiceGuide: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  message?: string;
}

// UI State Types
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
  data: any | null;
}

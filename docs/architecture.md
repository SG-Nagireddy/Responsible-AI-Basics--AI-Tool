# Architecture Guide - Career Advisor AI

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
│  React.js + TypeScript + Vite                                  │
│  (Port 5173)                                                    │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Components: Profile, Dashboard, JobRecs, Roadmap, Chat  │  │
│  │ Services: API Client, Auth Service                      │  │
│  │ State: Context API / Local State                        │  │
│  └──────────────────────────────────────────────────────────┘  │
└──────────────────┬──────────────────────────────────────────────┘
                   │ HTTP/REST
                   ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API LAYER                                    │
│  Express.js + TypeScript                                       │
│  (Port 5000)                                                    │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Middleware: Auth, Validation, Rate Limiting, CORS       │  │
│  │ Routes: /profile, /career, /jobs, /roadmap, /chat       │  │
│  │ Controllers: Business Logic                             │  │
│  │ Services: AI Integration, Recommendations Logic         │  │
│  │ Validators: Input Validation, Sanitization              │  │
│  │ Config: Environment-based setup                         │  │
│  └──────────────────────────────────────────────────────────┘  │
└──────────────────┬──────────────────────────────────────────────┘
                   │ Database / External APIs
        ┌──────────┴──────────┬─────────────────┐
        ▼                     ▼                 ▼
   ┌─────────┐          ┌─────────┐      ┌──────────┐
   │ MongoDB │          │ OpenAI  │      │ External │
   │ (Data)  │          │ API     │      │ Services │
   └─────────┘          └─────────┘      └──────────┘
```

## Frontend Architecture

### Directory Structure

```
frontend/src/
├── components/
│   ├── common/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── ErrorBoundary.tsx
│   │   └── ResponseDisclaimer.tsx
│   ├── forms/
│   │   ├── ProfileForm.tsx
│   │   ├── SkillsInput.tsx
│   │   └── CareerPreferencesForm.tsx
│   ├── dashboard/
│   │   ├── SkillsMatcher.tsx
│   │   ├── CareerSummary.tsx
│   │   └── ProgressChart.tsx
│   └── chatbot/
│       └── ChatInterface.tsx
├── pages/
│   ├── LandingPage.tsx
│   ├── ProfilePage.tsx
│   ├── DashboardPage.tsx
│   ├── JobRecommendationsPage.tsx
│   ├── RoadmapPage.tsx
│   ├── ChatbotPage.tsx
│   └── InterviewPage.tsx
├── services/
│   ├── api/
│   │   ├── client.ts
│   │   ├── profile.ts
│   │   ├── career.ts
│   │   ├── jobs.ts
│   │   ├── roadmap.ts
│   │   ├── chat.ts
│   │   └── interview.ts
│   └── auth/
│       └── authService.ts
├── hooks/
│   ├── useApi.ts
│   ├── useAuth.ts
│   ├── useProfile.ts
│   └── useFetch.ts
├── types/
│   ├── User.ts
│   ├── Job.ts
│   ├── Roadmap.ts
│   ├── Chat.ts
│   └── Interview.ts
├── utils/
│   ├── validators.ts
│   ├── formatters.ts
│   ├── errorHandlers.ts
│   └── constants.ts
├── App.tsx
└── main.tsx
```

### Component Hierarchy

```
App
├── Router
│   ├── LandingPage
│   ├── ProfilePage (ProfileForm)
│   ├── DashboardPage (CareerAnalysis)
│   │   ├── CareerSummary
│   │   ├── SkillsAssessment
│   │   └── CareerPaths
│   ├── JobRecommendationsPage
│   │   ├── JobCard (x multiple)
│   │   │   ├── SkillsMatcher
│   │   │   └── WhyRecommended
│   │   └── FiltersPanel
│   ├── RoadmapPage
│   │   ├── RoadmapTimeline
│   │   └── TaskCheckbox (x multiple)
│   ├── ChatbotPage (ChatInterface)
│   └── InterviewPage
│       ├── QuestionDisplay
│       └── AnswerEvaluation
├── Header
├── Sidebar
└── Footer
```

## Backend Architecture

### Directory Structure

```
backend/src/
├── controllers/
│   ├── profileController.ts
│   ├── careerController.ts
│   ├── jobsController.ts
│   ├── roadmapController.ts
│   ├── chatController.ts
│   └── interviewController.ts
├── services/
│   ├── profileService.ts
│   ├── careerAnalysisService.ts
│   ├── jobRecommendationService.ts
│   ├── roadmapService.ts
│   ├── chatService.ts
│   ├── interviewService.ts
│   ├── aiService.ts
│   └── responsibleAIService.ts
├── routes/
│   ├── profileRoutes.ts
│   ├── careerRoutes.ts
│   ├── jobsRoutes.ts
│   ├── roadmapRoutes.ts
│   ├── chatRoutes.ts
│   └── interviewRoutes.ts
├── middleware/
│   ├── auth.ts
│   ├── validation.ts
│   ├── errorHandler.ts
│   ├── rateLimiter.ts
│   ├── cors.ts
│   ├── logger.ts
│   └── sanitizer.ts
├── models/
│   ├── User.ts
│   ├── Profile.ts
│   ├── CareerAnalysis.ts
│   ├── JobRecommendation.ts
│   ├── Roadmap.ts
│   ├── ChatMessage.ts
│   └── Interview.ts
├── validators/
│   ├── profileValidator.ts
│   ├── jobValidator.ts
│   └── commonValidators.ts
├── config/
│   ├── database.ts
│   ├── openai.ts
│   └── environment.ts
├── utils/
│   ├── logger.ts
│   ├── errorMessages.ts
│   ├── prompts.ts
│   ├── mockData.ts
│   └── helpers.ts
└── index.ts
```

### API Layer Design

```
Request Flow:
1. Client sends HTTP request
2. Express middleware pipeline:
   - CORS & headers
   - Body parser
   - Authentication (if needed)
   - Input validation
   - Sanitization
3. Route handler dispatches to Controller
4. Controller calls Service layer
5. Service layer:
   - Business logic
   - Database operations (via Mongoose)
   - External API calls (OpenAI)
   - Responsible AI checks
6. Response formatted and sent back to client
7. Error handler catches and formats errors
```

## Database Schema

### User Profile Model

```typescript
interface Profile {
  userId: string;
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
  createdAt: Date;
  updatedAt: Date;
}
```

### Career Analysis Model

```typescript
interface CareerAnalysis {
  userId: string;
  profileId: string;
  profileSummary: string;
  currentSkillAssessment: string;
  strengths: string[];
  areasForImprovement: string[];
  suitableCareerPaths: string[];
  suggestedJobTitles: string[];
  generatedAt: Date;
}
```

### Job Recommendation Model

```typescript
interface JobRecommendation {
  userId: string;
  jobTitle: string;
  whySuitable: string;
  requiredSkills: string[];
  matchingSkills: string[];
  missingSkills: string[];
  experienceRequirements: string;
  nextSteps: string[];
  confidenceScore: number;
  generatedAt: Date;
  isAIGenerated: boolean;
  disclaimer: string;
}
```

## AI Integration Architecture

### OpenAI Service Layer

```
Request → AI Service
  ↓
Profile/Context Validation
  ↓
Sanitize Inputs (Prompt Injection Protection)
  ↓
Build Structured Prompt
  ↓
Call OpenAI API (with timeout & retry)
  ↓
Parse JSON Response
  ↓
Validate Response Structure
  ↓
Responsible AI Checks
  - Bias detection
  - Harmful content check
  - Factual validation
  ↓
Format Response
  ↓
Store in Database
  ↓
Return to Client
```

### Mock AI Fallback

When OpenAI API key is unavailable:
- Application still functions fully
- Uses pre-defined mock responses
- Same interface as real AI
- Deterministic for testing

## Security Architecture

### Input Validation & Sanitization

```
User Input
  ↓
Type Check (TypeScript)
  ↓
Schema Validation (Joi/Zod)
  ↓
Sanitization
  - Remove HTML tags
  - Escape special characters
  - Limit string length
  ↓
Trusted for Use
```

### Responsible AI Safeguards

```
AI Input Prompt Building
  ↓
Remove Sensitive Data
  ↓
Escape Special Characters
  ↓
Inject System Instructions
  ↓
Add Safety Guardrails
  ↓
Send to OpenAI
  ↓
Receive Response
  ↓
Validate JSON Structure
  ↓
Check for Harmful Content
  ↓
Check for Discrimination
  ↓
Add Disclaimer
  ↓
Return to User
```

## Testing Architecture

### Test Pyramid

```
          ▲
         /│\
        / │ \
       /  │  \                 E2E & Manual Tests
      /───┼───\               (UI Integration)
     /    │    \
    / API │ UI  \            Playwright Tests
   /──────┼──────\          (Page Object Model)
  /       │       \
 /   Unit  │ Unit  \       Unit Tests
/──────────┴────────\    (Services, Utils)
```

### Test Coverage by Module

**Profile Module:**
- Form submission (valid/invalid)
- Mandatory field validation
- Email format validation
- Experience range validation
- Skill input handling

**Career Analysis Module:**
- Profile analysis generation
- Strength/weakness identification
- Career path suggestions
- Bias detection in recommendations

**Job Recommendations:**
- Skill-based matching
- Missing skills identification
- Why-recommended explanation
- Disclaimer presence

**Learning Roadmap:**
- Roadmap generation
- Progress tracking
- Task completion
- Estimated time accuracy

**Chatbot:**
- Multi-turn conversations
- Context awareness
- Profile integration
- Safety guardrails

**Responsible AI:**
- No discriminatory recommendations
- Disclaimer presence
- Privacy protection
- Prompt injection resistance

## Deployment Architecture (Future)

```
Developer → Git → GitHub
              ↓
         GitHub Actions (CI/CD)
              ↓
         ├─ Lint & Type Check
         ├─ Run Tests
         ├─ Build Artifacts
         └─ Deploy
              ↓
         ├─ Frontend → Vercel
         ├─ Backend → AWS/Azure/Heroku
         └─ Database → MongoDB Atlas
              ↓
         Production Application
```

## Performance Considerations

- **Frontend Caching:** React Query for API caching
- **Backend Caching:** Redis for frequently accessed data
- **Database Indexing:** Indexes on userId, email, frequently queried fields
- **API Rate Limiting:** Prevent abuse and DoS
- **Lazy Loading:** Components and routes
- **Image Optimization:** Compressed assets
- **Request/Response Size:** Pagination for lists

## Error Handling Strategy

```
Error Occurs
  ↓
  ├─ Validation Error → 400 Bad Request
  ├─ Authentication Error → 401 Unauthorized
  ├─ Authorization Error → 403 Forbidden
  ├─ Not Found → 404 Not Found
  ├─ Server Error → 500 Internal Server Error
  ├─ Rate Limit → 429 Too Many Requests
  └─ Timeout → 504 Gateway Timeout
  ↓
Format Error Response
  ├─ Error Code
  ├─ User-friendly Message
  ├─ Developer Details (in dev mode)
  └─ Timestamp
  ↓
Log to Monitoring System
  ↓
Return to Client
```

---

**Architecture Last Updated:** October 2026

This architecture ensures scalability, maintainability, and adherence to Responsible AI principles.

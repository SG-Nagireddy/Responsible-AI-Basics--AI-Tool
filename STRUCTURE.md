# Project Structure Reference

## Complete Directory Layout

```
Career-Advisor-AI/
│
├── frontend/                          # React + Vite + TypeScript UI
│   ├── src/
│   │   ├── components/
│   │   │   └── common/
│   │   │       ├── Layout.tsx         # Header & Footer component
│   │   │       ├── UI.tsx             # LoadingSpinner, ErrorMessage, ErrorBoundary
│   │   │       └── Disclaimers.tsx    # ResponsibleAIDisclaimer, PrivacyNotice
│   │   │
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx        # Home page with features & CTA
│   │   │   ├── ProfilePage.tsx        # Career profile creation form
│   │   │   ├── DashboardPage.tsx      # AI career analysis display
│   │   │   ├── JobRecommendationsPage.tsx   # Job matching results
│   │   │   ├── RoadmapPage.tsx        # Learning roadmap display
│   │   │   ├── ChatbotPage.tsx        # AI career chat
│   │   │   ├── InterviewPage.tsx      # Interview prep
│   │   │   └── index.ts               # Barrel export
│   │   │
│   │   ├── services/
│   │   │   ├── api/
│   │   │   │   ├── client.ts          # Axios HTTP client with interceptors
│   │   │   │   ├── profile.ts         # Profile CRUD operations
│   │   │   │   ├── career.ts          # Career analysis service
│   │   │   │   ├── jobs.ts            # Job recommendations service
│   │   │   │   ├── roadmap.ts         # Roadmap generation service
│   │   │   │   ├── chat.ts            # Chat message service
│   │   │   │   └── interview.ts       # Interview questions service
│   │   │   └── index.ts               # Barrel export
│   │   │
│   │   ├── hooks/
│   │   │   └── index.ts               # useApi, useFetch, useLocalStorage
│   │   │
│   │   ├── types/
│   │   │   └── index.ts               # All TypeScript interfaces & types
│   │   │
│   │   ├── utils/
│   │   │   └── helpers.ts             # 40+ utility functions
│   │   │
│   │   ├── App.tsx                    # Main app with routing
│   │   ├── main.tsx                   # React entry point
│   │   └── index.css                  # Global styles & animations
│   │
│   ├── index.html                     # HTML entry point
│   ├── package.json                   # Dependencies & scripts
│   ├── tsconfig.json                  # TypeScript configuration
│   ├── vite.config.ts                 # Vite build config
│   ├── .env.example                   # Environment variables template
│   ├── .gitignore                     # Git ignore patterns
│   ├── .eslintrc.json                 # ESLint config
│   └── .prettierrc.json               # Prettier config
│
├── backend/                           # Node.js + Express + MongoDB API
│   ├── src/
│   │   ├── config/
│   │   │   ├── environment.ts         # Config variables from .env
│   │   │   └── database.ts            # MongoDB connection
│   │   │
│   │   ├── models/
│   │   │   ├── Profile.ts             # User career profile schema
│   │   │   └── CareerAnalysis.ts      # AI analysis results schema
│   │   │
│   │   ├── routes/
│   │   │   ├── profileRoutes.ts       # Profile CRUD endpoints
│   │   │   ├── careerRoutes.ts        # Career analysis endpoints
│   │   │   ├── jobsRoutes.ts          # Job recommendations endpoints
│   │   │   └── otherRoutes.ts         # Roadmap, Chat, Interview endpoints
│   │   │
│   │   ├── services/
│   │   │   ├── aiService.ts           # OpenAI API integration with mock fallback
│   │   │   ├── profileService.ts      # Profile business logic (if needed)
│   │   │   └── careerAnalysisService.ts # Career analysis logic (if needed)
│   │   │
│   │   ├── middleware/
│   │   │   └── errorHandler.ts        # ApiError class & error handling
│   │   │
│   │   ├── utils/
│   │   │   ├── logger.ts              # Winston logger with levels
│   │   │   ├── helpers.ts             # Sanitization, validation, ID generation
│   │   │   └── mockData.ts            # Fallback responses for offline mode
│   │   │
│   │   └── index.ts                   # Express server entry point
│   │
│   ├── package.json                   # Dependencies & scripts
│   ├── tsconfig.json                  # TypeScript configuration
│   ├── .env.example                   # Environment variables template
│   ├── .gitignore                     # Git ignore patterns
│   ├── .eslintrc.json                 # ESLint config
│   ├── nodemon.json                   # Nodemon watch config
│   └── logs/
│       └── app.log                    # Application logs
│
├── automation/                        # Playwright E2E & API Tests
│   ├── tests/
│   │   ├── e2e/
│   │   │   └── profile.spec.ts        # Profile workflow tests
│   │   │
│   │   ├── api/
│   │   │   └── api.spec.ts            # API integration tests
│   │   │
│   │   ├── pages/
│   │   │   ├── BasePage.ts            # Page Object base class
│   │   │   └── AppPages.ts            # ProfilePage, DashboardPage POMs
│   │   │
│   │   └── fixtures/
│   │       └── test-data.ts           # Test profiles and data
│   │
│   ├── responsible-ai.spec.ts         # Bias detection and AI safeguard tests
│   ├── playwright.config.ts           # Playwright configuration
│   ├── package.json                   # Dependencies & test scripts
│   ├── .env.example                   # Environment variables template
│   ├── .gitignore                     # Git ignore patterns
│   ├── playwright-report/             # HTML test reports (generated)
│   └── test-results/                  # Test results (generated)
│
├── docs/                              # Documentation
│   ├── architecture.md                # System architecture & diagrams
│   ├── api-documentation.md           # Full API endpoint specs
│   ├── responsible-ai.md              # Responsible AI implementation guide
│   ├── test-strategy.md               # Testing approach & examples
│   └── deployment.md                  # Deployment instructions (optional)
│
├── .gitignore                         # Root git ignore patterns
├── README.md                          # Main project documentation
├── EXECUTION_GUIDE.md                 # Complete execution instructions
└── STRUCTURE.md                       # This file
```

---

## Key Files Description

### Frontend Core

| File | Purpose | Key Components |
|------|---------|-----------------|
| `src/App.tsx` | Main app component | Routes (7 paths), ErrorBoundary, Header, Footer |
| `src/services/api/client.ts` | HTTP client | Axios instance, response interceptor, error handling |
| `src/services/api/*.ts` | Service layer | profileService, careerService, jobsService, etc. |
| `src/types/index.ts` | Type definitions | Profile, CareerAnalysis, JobRecommendation, etc. |
| `src/hooks/index.ts` | Custom hooks | useApi, useFetch, useLocalStorage |
| `src/utils/helpers.ts` | Utilities | 40+ functions for validation, formatting, DOM ops |
| `src/components/common/*.tsx` | UI components | Layout, ErrorBoundary, Disclaimers, Spinner |
| `src/pages/LandingPage.tsx` | Home page | Hero, features, CTA buttons |
| `src/pages/ProfilePage.tsx` | Profile form | Form fields, validation, submission |
| `src/pages/DashboardPage.tsx` | Results display | Analysis, strengths, recommendations links |

### Backend Core

| File | Purpose | Exports |
|------|---------|---------|
| `src/index.ts` | Server entry | Express app, middleware pipeline, routes, startup |
| `src/config/environment.ts` | Config mgmt | PORT, MONGODB_URI, OPENAI_API_KEY, etc. |
| `src/config/database.ts` | DB connection | connectDatabase(), disconnectDatabase() |
| `src/models/Profile.ts` | Profile schema | IProfile interface, ProfileSchema, Profile model |
| `src/models/CareerAnalysis.ts` | Analysis schema | ICareerAnalysis interface, CareerAnalysisSchema |
| `src/routes/profileRoutes.ts` | Profile endpoints | POST/GET/PUT/DELETE profile routes |
| `src/routes/careerRoutes.ts` | Career endpoints | POST analyze, GET analysis |
| `src/routes/jobsRoutes.ts` | Jobs endpoints | POST recommend job endpoint |
| `src/routes/otherRoutes.ts` | Other endpoints | Roadmap, Chat, Interview routes |
| `src/services/aiService.ts` | AI integration | analyzeProfile(), generateJobRecs(), chat() |
| `src/utils/mockData.ts` | Mock responses | getMockCareerAnalysis(), getMockJobRecommendations() |
| `src/utils/helpers.ts` | Utilities | sanitizeInput(), validateEmail(), generateUserId() |
| `src/middleware/errorHandler.ts` | Error handling | ApiError class, errorHandler middleware |
| `src/utils/logger.ts` | Logging | Logger class with error/warn/info/debug |

### Automation Tests

| File | Purpose | Test Count |
|------|---------|-----------|
| `tests/e2e/profile.spec.ts` | Profile workflow | 6 tests (creation, validation, errors) |
| `tests/api/api.spec.ts` | API integration | 12 tests (CRUD, validation, errors) |
| `tests/responsible-ai.spec.ts` | Fairness & safety | 6 tests (bias, disclaimers, input safety) |
| `tests/pages/BasePage.ts` | POM base class | Helper methods (navigate, click, fill, etc.) |
| `tests/pages/AppPages.ts` | App page objects | ProfilePage, DashboardPage methods |
| `tests/fixtures/test-data.ts` | Test data | Test profiles, invalid inputs, malicious inputs |

---

## Configuration Files

### Environment Setup

```
backend/.env                  Backend configuration (DB, API key, ports)
frontend/.env                 Frontend configuration (API URL)
automation/.env               Test configuration (base URLs)
```

### Package Management

```
backend/package.json          Node.js dependencies + scripts
frontend/package.json         React dependencies + scripts
automation/package.json       Playwright dependencies + test scripts
```

### Build Configuration

```
backend/tsconfig.json         TypeScript configuration
backend/nodemon.json          File watch configuration
frontend/tsconfig.json        TypeScript configuration
frontend/vite.config.ts       Vite build tool configuration
automation/playwright.config.ts Playwright configuration
```

---

## Data Models

### Profile Schema

```typescript
{
  userId: string (indexed, unique)
  fullName: string
  email: string (indexed, lowercase)
  education: string
  yearsOfExperience: number (0-80)
  currentJobRole: string
  technicalSkills: string[]
  softSkills: string[]
  preferredJobRoles: string[]
  preferredLocations: string[]
  careerInterests: string[]
  expectedSalaryRange?: { min: number, max: number }
  timestamps: { createdAt, updatedAt }
}
```

### CareerAnalysis Schema

```typescript
{
  userId: string (indexed)
  profileId: string
  profileSummary: string
  currentSkillAssessment: {
    level: "Beginner" | "Intermediate" | "Advanced" | "Expert"
    score: number (0-10)
    description: string
  }
  strengths: string[]
  areasForImprovement: string[]
  suitableCareerPaths: string[]
  suggestedJobTitles: string[]
  disclaimer: string
  aiGeneratedBy: string (default "OpenAI GPT-4")
  timestamps: { createdAt, updatedAt }
}
```

---

## API Routes Summary

### Profile Routes

```
POST   /api/profile              Create profile
GET    /api/profile/:userId      Get profile
PUT    /api/profile/:userId      Update profile
DELETE /api/profile/:userId      Delete profile
```

### Career Routes

```
POST /api/career/analyze         Analyze profile
GET  /api/career/:userId         Get analysis
```

### Jobs Routes

```
POST /api/jobs/recommend         Get recommendations
```

### Other Routes

```
POST /api/roadmap/generate       Generate roadmap
GET  /api/roadmap/:userId        Get roadmap
POST /api/chat                   Send chat message
POST /api/interview/generate     Generate interview questions
GET  /api/health                 Health check
```

---

## Development Workflow

### Adding a New Feature

1. **Backend**
   - Create model in `src/models/` if needed
   - Create/update route in `src/routes/`
   - Add service logic in `src/services/` if needed
   - Add validation if needed

2. **Frontend**
   - Create page in `src/pages/` or component in `src/components/`
   - Add service call in `src/services/api/`
   - Add type definitions in `src/types/index.ts`
   - Add route in `src/App.tsx`

3. **Tests**
   - Add E2E test in `tests/e2e/`
   - Add API test in `tests/api/`
   - Add Page Object Model if needed

---

## File Naming Conventions

- **Components**: PascalCase (e.g., `ProfilePage.tsx`, `LoadingSpinner.tsx`)
- **Services**: camelCase with domain (e.g., `profileService.ts`, `aiService.ts`)
- **Types/Interfaces**: PascalCase (e.g., `Profile`, `ICareerAnalysis`)
- **Utilities**: camelCase (e.g., `sanitizeInput`, `generateUserId`)
- **Constants**: UPPER_SNAKE_CASE
- **Tests**: camelCase.spec.ts (e.g., `profile.spec.ts`)

---

## Import Path Aliases

Use configured path aliases for cleaner imports:

```typescript
// Instead of:
import { Profile } from '../../../types/index';

// Use:
import { Profile } from '@types';  // @ resolves to src/

// Aliases:
@components  →  src/components
@pages       →  src/pages
@services    →  src/services
@types       →  src/types
@utils       →  src/utils
@hooks       →  src/hooks
@config      →  src/config
@models      →  src/models
@routes      →  src/routes
@middleware  →  src/middleware
```

---

## Build Outputs

### Frontend Build

```
frontend/dist/
├── index.html           # Minified HTML
├── assets/
│   ├── main.{hash}.js   # Bundled JavaScript
│   ├── main.{hash}.css  # Bundled CSS
│   └── ...              # Images, fonts
```

### Backend Build

```
backend/dist/
└── **/*.js              # Transpiled TypeScript to JavaScript
```

---

## Testing Artifacts

```
automation/
├── test-results/        # JUnit XML reports
├── playwright-report/   # HTML test reports
└── .playwright/         # Browser binaries cache
```

---

## Summary

- **35+ frontend files** - Complete React + Vite + TypeScript UI
- **20+ backend files** - Complete Express + MongoDB + OpenAI API
- **15+ test files** - Comprehensive E2E, API, and Responsible AI tests
- **4 documentation files** - Architecture, API, Responsible AI, Testing strategy
- **All configuration** - Environment, build, lint, test configuration
- **Production-ready** - Error handling, logging, input validation, security


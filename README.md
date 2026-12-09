# Career Advisor AI - End-to-End Responsible AI Assistant

A comprehensive AI-powered Career Advisor application built with React, Node.js, Express, MongoDB, and OpenAI API. Features intelligent career analysis, personalized job recommendations, learning roadmaps, and interview preparation with built-in Responsible AI safeguards.

## 🎯 Project Objective

Career Advisor AI helps users:
- Create detailed career profiles
- Analyze current career trajectory
- Receive AI-powered job recommendations
- Identify skill gaps
- Generate personalized learning roadmaps
- Practice interview preparation
- Chat with an AI career advisor

All with strict adherence to Responsible AI principles including fairness, transparency, privacy, and bias prevention.

## 🏗️ Architecture Overview

```
career-advisor-ai/
├── frontend/              # React + Vite + TypeScript UI
├── backend/               # Node.js + Express + MongoDB API
├── automation/            # Playwright E2E & API tests
├── docs/                  # Architecture and guides
└── .gitignore
```

## 🛠️ Technology Stack

### Frontend
- React.js with TypeScript
- Vite (build tool)
- Material UI / Tailwind CSS
- Responsive design
- ESLint + Prettier

### Backend
- Node.js + Express.js
- TypeScript
- MongoDB + Mongoose
- REST APIs
- JWT authentication
- Rate limiting & security middleware

### AI Integration
- OpenAI API (with environment variables)
- Fallback mock responses
- Structured JSON responses
- Prompt injection protection

### Testing
- Playwright with TypeScript
- Page Object Model (POM)
- API testing
- E2E testing
- Accessibility checks
- HTML reporting

### Code Quality
- TypeScript strict mode
- ESLint
- Prettier
- SOLID principles

## 📦 Prerequisites

- **Node.js** 18+ (with npm or yarn)
- **MongoDB** 5.0+ (local or MongoDB Atlas)
- **OpenAI API key** (optional - mock mode available)
- **Git**

## 🚀 Quick Start

### 1. Clone and Setup

```bash
cd "d:\Disperz\Responsible AI Basics, AI Tool"
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and OpenAI key
npm run dev
```

Backend runs on: `http://localhost:5000`

### 3. Frontend Setup (New Terminal)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs on: `http://localhost:5173`

### 4. Run Automation Tests (New Terminal)

```bash
cd automation
npm install
npx playwright install
npm run test
```

## 📝 Environment Configuration

### Backend `.env`
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/career-advisor
OPENAI_API_KEY=your-key-here
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:5173
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend `.env`
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Career Advisor AI
```

## 🌟 Key Features

### Module 1: User Profile
- Comprehensive career profile form
- Skills and experience tracking
- Career preferences and interests
- Input validation
- No sensitive personal data collection

### Module 2: AI Career Analysis
- Profile-based skill assessment
- Career strengths identification
- Areas for improvement
- Suitable career paths
- All AI-generated content disclosed

### Module 3: Job Recommendations
- Skill-based job matching
- Why you're suitable explanation
- Missing skills identification
- Next steps guidance
- Clear AI disclaimer

### Module 4: Learning Roadmap
- Personalized learning paths
- Multiple skill levels
- Weekly plans
- Practical projects
- Progress tracking

### Module 5: AI Career Chatbot
- Context-aware conversations
- Multi-turn dialogue
- User profile integration
- Safety guardrails

### Module 6: Interview Preparation
- Technical questions generation
- Scenario-based questions
- HR interview practice
- Mock interviews with feedback

## 🛡️ Responsible AI Implementation

### Fairness & Bias Prevention
- ✅ No gender, religion, caste, race, age, or disability discrimination
- ✅ Skills and qualifications focused recommendations
- ✅ Dedicated test cases for bias detection
- ✅ Inclusive language throughout

### Transparency
- ✅ Explains why jobs are recommended
- ✅ Shows skills used for matching
- ✅ Clear AI disclaimer on all recommendations
- ✅ No false employment guarantees

### Privacy & Security
- ✅ Environment-based credential management
- ✅ Input validation and sanitization
- ✅ Secure API practices
- ✅ No sensitive data in logs
- ✅ API keys never exposed in frontend

### AI Safety
- ✅ Prompt injection protection
- ✅ Untrusted input handling
- ✅ Response validation
- ✅ Structured output validation
- ✅ Hallucination handling
- ✅ Safe fallback responses

### Human Oversight
- ✅ User review mechanisms
- ✅ Final decisions remain with user
- ✅ Encourages verification of information
- ✅ Clear limitations disclosed

## 📚 Documentation

- [Architecture Guide](./docs/architecture.md)
- [API Documentation](./docs/api-documentation.md)
- [Responsible AI Deep Dive](./docs/responsible-ai.md)
- [Testing Strategy](./docs/test-strategy.md)

## 🧪 Running Tests

### Run All Tests
```bash
cd automation
npm run test
```

### Run Specific Test Suite
```bash
npx playwright test profile.spec.ts
```

### View Test Report
```bash
npx playwright show-report
```

### Debug Mode
```bash
npx playwright test --debug
```

## 📊 Test Coverage

- ✅ 25+ E2E UI tests
- ✅ 15+ API tests
- ✅ 10+ Responsible AI test scenarios
- ✅ Positive and negative scenarios
- ✅ Accessibility checks

## 🔧 Development Commands

### Backend
```bash
npm run dev          # Start with hot reload
npm run build        # Build TypeScript
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
npm run test         # Run tests (if configured)
```

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```

### Automation
```bash
npm run test         # Run all tests
npm run test:headed  # Run with browser visible
npm run test:debug   # Debug mode
npm run test:api     # API tests only
npm run test:ui      # UI tests only
npm run report        # Open HTML report
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify network access if using MongoDB Atlas

### OpenAI API Issues
- Verify API key in `.env`
- Check rate limits
- App works without key in mock mode

### Playwright Tests Failing
- Update browser binaries: `npx playwright install`
- Clear browser cache: `rm -rf .playwright`
- Run with debug: `npx playwright test --debug`

### Port Already in Use
- Backend: Change PORT in `.env`
- Frontend: Vite uses next available port automatically

## 📦 Project Structure

```
frontend/
├── src/
│   ├── components/        # React components
│   ├── pages/            # Page components
│   ├── services/         # API services
│   ├── hooks/            # Custom hooks
│   ├── types/            # TypeScript types
│   ├── utils/            # Utilities
│   ├── App.tsx           # Main component
│   └── main.tsx          # Entry point
├── .env.example
├── package.json
├── tsconfig.json
└── vite.config.ts

backend/
├── src/
│   ├── controllers/      # Request handlers
│   ├── services/         # Business logic
│   ├── routes/           # API routes
│   ├── middleware/       # Express middleware
│   ├── models/           # MongoDB schemas
│   ├── validators/       # Input validation
│   ├── config/           # Configuration
│   ├── utils/            # Utilities
│   └── index.ts          # Server entry
├── .env.example
├── package.json
├── tsconfig.json
└── nodemon.json

automation/
├── tests/
│   ├── e2e/              # E2E UI tests
│   ├── api/              # API tests
├── pages/                # Page Object Models
├── fixtures/             # Test fixtures
├── utils/                # Test utilities
├── playwright.config.ts  # Playwright config
├── .env.example
└── package.json
```

## 📄 License

This project is created for educational and demonstration purposes.

## 👥 Contributors

Built following Responsible AI principles and SOLID software engineering practices.

---

**Last Updated:** October 2026

For questions or contributions, please refer to the documentation in the `docs/` folder.

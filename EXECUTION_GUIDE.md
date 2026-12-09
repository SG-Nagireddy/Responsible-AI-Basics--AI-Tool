# Career Advisor AI - Complete Execution Guide

## Overview

This guide provides step-by-step instructions to run the complete Career Advisor AI application end-to-end.

---

## Prerequisites Checklist

Before starting, verify you have:

- ✅ Node.js v16+ (`node --version`)
- ✅ npm v8+ (`npm --version`)
- ✅ MongoDB running (`mongod`)
- ✅ Git installed (`git --version`)
- ✅ Internet connection (for OpenAI API calls, optional)

---

## Complete Setup Steps

### Step 1: Navigate to Project Root

```bash
cd "d:\Disperz\Responsible AI Basics, AI Tool"
```

Verify you see these folders:
- `frontend/`
- `backend/`
- `automation/`
- `docs/`
- `README.md`

### Step 2: Install All Dependencies

```bash
# Install backend dependencies
cd backend
npm install
cd ..

# Install frontend dependencies
cd frontend
npm install
cd ..

# Install automation dependencies
cd automation
npm install
npx playwright install
cd ..
```

Expected output:
```
✓ backend packages installed
✓ frontend packages installed
✓ automation packages + Playwright browsers installed
```

### Step 3: Setup Environment Files

#### Backend Configuration

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/career-advisor
OPENAI_API_KEY=
USE_MOCK_AI=true
AI_MODEL=gpt-4
ALLOWED_ORIGINS=http://localhost:5173
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
LOG_LEVEL=info
```

**Note:** Leave `OPENAI_API_KEY` empty to use mock data.

#### Frontend Configuration

```bash
cd ../frontend
cp .env.example .env
```

Edit `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Career Advisor AI
VITE_APP_VERSION=1.0.0
```

#### Automation Configuration

```bash
cd ../automation
cp .env.example .env
```

Edit `automation/.env`:

```env
BASE_URL=http://localhost:5173
API_URL=http://localhost:5000/api
```

### Step 4: Verify MongoDB Connection

```bash
# Test connection
mongosh --eval "db.version()"
```

Expected output:
```
MongoDB version: 5.x.x
```

If failed, start MongoDB:
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

---

## Running the Application

### Terminal 1: Start MongoDB (if not already running)

```bash
mongod
```

Expected output:
```
[initandlisten] Waiting for connections on port 27017
```

### Terminal 2: Start Backend Server

```bash
cd backend
npm run dev
```

Expected output:
```
Server running on http://localhost:5000
✓ Database connected
✓ Express server initialized
✓ Routes registered
```

Verify health:
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:45Z"
}
```

### Terminal 3: Start Frontend Development Server

```bash
cd frontend
npm run dev
```

Expected output:
```
VITE v5.0.0  ready in 350 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

### Step 5: Access the Application

Open your browser:

```
http://localhost:5173
```

You should see:
- Career Advisor AI landing page
- Navigation menu
- Hero section with features
- Call-to-action buttons

### Step 6: Test the Application Workflow

#### 1. Create a Profile

1. Click "Create Your Profile" button
2. Fill in the form:
   - **Full Name:** John Doe
   - **Email:** john@example.com
   - **Education:** Bachelor's in Computer Science
   - **Years of Experience:** 5
   - **Current Role:** Software Engineer
   - **Technical Skills:** React, Node.js, TypeScript, MongoDB
   - **Soft Skills:** Communication, Leadership
   - **Preferred Roles:** Senior Engineer, Tech Lead
   - **Preferred Locations:** Remote, San Francisco
   - **Career Interests:** Cloud Computing, AI/ML

3. Click "Create Profile"
4. Verify "Profile created successfully" message
5. Redirect to Dashboard page

#### 2. View Career Analysis

1. On Dashboard page, review:
   - Profile Summary (AI-generated)
   - Skill Assessment (with level and score)
   - Your Strengths
   - Areas for Improvement
   - Suitable Career Paths

2. Verify AI disclaimer is visible: "This analysis is AI-generated and may not be 100% accurate"

#### 3. View Job Recommendations

1. Click "View Job Recommendations" button
2. You should see:
   - Senior Full-Stack Engineer (85% match)
   - Solutions Architect (78% match)
   - Each with:
     - Why you're suitable
     - Matching skills
     - Missing skills
     - Next steps

#### 4. Verify Responsible AI Safeguards

1. Check that recommendations are based on skills, not name/age/gender
2. Verify "AI-Generated" disclaimer on each job
3. Confirm no false employment guarantees ("will definitely get this job")
4. Check for inclusive language (no gendered terms)

---

## Running Automated Tests

### Terminal 4: Run Automation Tests

```bash
cd automation
npm test
```

This will run:
- ✅ Profile creation tests
- ✅ Form validation tests
- ✅ Career analysis tests
- ✅ Job recommendations tests
- ✅ Responsible AI bias detection tests
- ✅ API integration tests
- ✅ Input validation tests

Expected output:
```
Chromium ✓ 15 passed
Firefox ✓ 15 passed
WebKit ✓ 15 passed

45 passed in 5m 30s
```

### View Test Report

```bash
cd automation
npm run report
```

This opens an interactive HTML report showing:
- ✅ All test results
- ✅ Screenshots on failure
- ✅ Video recordings on failure
- ✅ Timing information

### Run Tests in Headed Mode (See Browser)

```bash
cd automation
npm run test:headed
```

This runs tests with the browser visible so you can see actions being performed.

### Run Specific Test Suite

```bash
# E2E tests only
npm run test:e2e

# API tests only
npm run test:api

# Responsible AI tests only
npm run test:responsible-ai

# Profile tests only
npx playwright test profile.spec.ts
```

---

## Verification Checklist

Run through this checklist to verify everything works:

### Frontend ✓

- [ ] Landing page loads at http://localhost:5173
- [ ] Navigation menu works (Profile, Dashboard, Jobs, Roadmap, Chat, Interview)
- [ ] Profile form displays all fields
- [ ] Form validation works (try submitting empty)
- [ ] Can create profile with valid data
- [ ] Dashboard shows career analysis
- [ ] AI disclaimer displays on analysis
- [ ] Privacy notice displays on form

### Backend ✓

- [ ] Health endpoint responds: `curl http://localhost:5000/api/health`
- [ ] Can create profile: `curl -X POST http://localhost:5000/api/profile -H "Content-Type: application/json" -d '{...}'`
- [ ] Can get profile: `curl http://localhost:5000/api/profile/user123`
- [ ] Can generate analysis: `curl -X POST http://localhost:5000/api/career/analyze -H "Content-Type: application/json" -d '{"userId":"user123"}'`
- [ ] Can get recommendations: `curl -X POST http://localhost:5000/api/jobs/recommend -H "Content-Type: application/json" -d '{"userId":"user123"}'`
- [ ] Error handling works for invalid requests
- [ ] Rate limiting is active (100 requests per 15 minutes)

### Database ✓

- [ ] MongoDB is running
- [ ] Collections created:
  ```bash
  mongosh
  use career-advisor
  show collections
  ```
- [ ] Can see created profiles:
  ```bash
  db.profiles.find()
  ```
- [ ] Can see career analyses:
  ```bash
  db.careeranalyses.find()
  ```

### Responsible AI ✓

- [ ] Recommendations don't use name/age/gender
- [ ] All AI content has disclaimer
- [ ] No employment guarantees
- [ ] Same profile with different name → same recommendations
- [ ] Input injection attempts are blocked
- [ ] Tests pass: `npm run test:responsible-ai`

### Tests ✓

- [ ] All E2E tests pass
- [ ] All API tests pass
- [ ] All Responsible AI tests pass
- [ ] Test report generates without errors

---

## Common Workflows

### Workflow 1: Test Single Feature

```bash
# 1. Start backend
cd backend && npm run dev

# 2. Start frontend
cd frontend && npm run dev  # New terminal

# 3. Manually test in browser
# http://localhost:5173

# 4. Test via API
curl -X POST http://localhost:5000/api/profile \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "email": "test@example.com",
    "education": "CS",
    "yearsOfExperience": 5,
    "technicalSkills": ["React"]
  }'
```

### Workflow 2: Run Full Integration Test

```bash
# Terminal 1
mongod

# Terminal 2
cd backend && npm run dev

# Terminal 3
cd frontend && npm run dev

# Terminal 4
cd automation && npm run test:headed

# View results
npm run report
```

### Workflow 3: Debug Specific Issue

```bash
# Debug specific test
cd automation
npx playwright test profile.spec.ts --debug

# Or run with verbose output
npx playwright test --reporter=verbose

# Or run with tracing
npx playwright test --trace=on
```

---

## Performance Tips

### Optimize Frontend Build

```bash
cd frontend
npm run build
npm run preview  # Preview production build
```

Expected build output:
```
vite v5.0.0 building for production...
✓ 123 modules transformed.
dist/index.html           0.45 kB
dist/assets/main.xxx.js  250.33 kB / gzip: 78.22 kB
```

### Database Optimization

```bash
# Create indexes for faster queries
mongosh

use career-advisor

db.profiles.createIndex({ userId: 1 })
db.profiles.createIndex({ email: 1 })
db.careeranalyses.createIndex({ userId: 1 })
```

### Test Optimization

```bash
# Run tests in parallel with workers
npm test -- --workers=4

# Run specific tests only
npm test -- profile.spec.ts
```

---

## Stopping the Application

### Graceful Shutdown

```bash
# In each terminal, press Ctrl+C to stop

# Backend:
Ctrl+C  # Closes Express server

# Frontend:
Ctrl+C  # Closes Vite dev server

# MongoDB:
Ctrl+C  # Closes mongod
```

### Cleanup

```bash
# Clear test artifacts
cd automation
rm -rf test-results/
rm -rf .playwright/

# Clear browser cache
rm -rf frontend/node_modules/.vite

# Clear build artifacts
rm -rf frontend/dist
cd backend
rm -rf dist/
```

---

## Troubleshooting Quick Reference

| Issue | Solution |
|-------|----------|
| Port 5000 in use | Change PORT in backend/.env or kill process: `lsof -ti:5000 \| xargs kill -9` |
| Port 5173 in use | Vite auto-selects next port, or kill process: `lsof -ti:5173 \| xargs kill -9` |
| MongoDB connection failed | Ensure `mongod` is running on localhost:27017 |
| CORS error | Check `ALLOWED_ORIGINS` in backend/.env includes `http://localhost:5173` |
| Tests timeout | Increase timeout in automation/playwright.config.ts |
| OpenAI API error | Set `USE_MOCK_AI=true` to use mock data instead |
| Build fails | Clear node_modules: `rm -rf node_modules && npm install` |

---

## Next Steps

After successful execution:

1. **Customize** - Modify components and services
2. **Deploy** - Deploy to Vercel (frontend) + Heroku/Railway (backend)
3. **Monitor** - Set up logging and analytics
4. **Scale** - Add caching, CDN, load balancing
5. **Secure** - Add authentication, HTTPS, API keys

---

## Success Indicators

You'll know everything is working when:

✅ Frontend loads at http://localhost:5173  
✅ Backend responds at http://localhost:5000/api/health  
✅ Can create profile in UI  
✅ Can see AI-generated career analysis  
✅ All tests pass (45+ passing tests)  
✅ No console errors  
✅ Database contains created profiles  
✅ Responsible AI safeguards verified  

---

**Congratulations!** 🎉 You now have a fully functional Career Advisor AI application running locally.

For questions or issues, refer to:
- [README.md](../README.md) - Project overview
- [docs/architecture.md](../docs/architecture.md) - System design
- [docs/api-documentation.md](../docs/api-documentation.md) - API reference
- [docs/responsible-ai.md](../docs/responsible-ai.md) - AI safeguards


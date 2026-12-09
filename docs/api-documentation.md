# API Documentation - Career Advisor AI

## Base URL

```
Development: http://localhost:5000/api
Production: https://api.careeraidosor.com/api
```

## Response Format

All API responses follow a consistent format:

### Success Response (200, 201)
```json
{
  "success": true,
  "data": {
    // Response data here
  },
  "message": "Operation completed successfully"
}
```

### Error Response (4xx, 5xx)
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "User-friendly error message",
    "details": {} // Only in development
  }
}
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <JWT_TOKEN>
```

## API Endpoints

---

## 1. Profile Management

### POST /profile
Create a new user profile.

**Request:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "education": "Bachelor's in Computer Science",
  "yearsOfExperience": 5,
  "currentJobRole": "Software Engineer",
  "technicalSkills": ["JavaScript", "React", "Node.js", "MongoDB"],
  "softSkills": ["Communication", "Leadership", "Problem-solving"],
  "preferredJobRoles": ["Senior Engineer", "Tech Lead", "Architect"],
  "preferredLocations": ["Remote", "San Francisco", "New York"],
  "careerInterests": ["Cloud Computing", "AI/ML", "DevOps"],
  "expectedSalaryRange": {
    "min": 120000,
    "max": 180000
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "profile_123",
    "userId": "user_123",
    "fullName": "John Doe",
    "createdAt": "2026-10-31T10:00:00Z"
  }
}
```

**Status Codes:**
- 201 Created - Profile created successfully
- 400 Bad Request - Invalid input
- 409 Conflict - Profile already exists for user

---

### GET /profile/:userId
Retrieve user's career profile.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "profile_123",
    "userId": "user_123",
    "fullName": "John Doe",
    "email": "john@example.com",
    "education": "Bachelor's in Computer Science",
    "yearsOfExperience": 5,
    "currentJobRole": "Software Engineer",
    "technicalSkills": ["JavaScript", "React", "Node.js", "MongoDB"],
    "softSkills": ["Communication", "Leadership", "Problem-solving"],
    "preferredJobRoles": ["Senior Engineer", "Tech Lead"],
    "preferredLocations": ["Remote", "San Francisco"],
    "careerInterests": ["Cloud Computing", "AI/ML"],
    "expectedSalaryRange": {
      "min": 120000,
      "max": 180000
    },
    "createdAt": "2026-10-31T10:00:00Z",
    "updatedAt": "2026-10-31T12:00:00Z"
  }
}
```

---

### PUT /profile/:userId
Update user's career profile.

**Request:** Same as POST /profile (partial updates allowed)

**Response:** Updated profile object

---

### DELETE /profile/:userId
Delete user's career profile.

**Response:**
```json
{
  "success": true,
  "message": "Profile deleted successfully"
}
```

---

## 2. Career Analysis

### POST /career/analyze
Analyze user's career profile using AI.

**Request:**
```json
{
  "userId": "user_123",
  "includeSkillGaps": true,
  "useMockData": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "analysis_123",
    "userId": "user_123",
    "profileSummary": "Experienced software engineer with strong full-stack capabilities...",
    "currentSkillAssessment": {
      "level": "Advanced",
      "score": 8.5,
      "description": "Strong technical foundation with expertise in modern web technologies"
    },
    "strengths": [
      "Full-stack development expertise",
      "Cloud architecture knowledge",
      "Strong problem-solving skills",
      "Team leadership experience"
    ],
    "areasForImprovement": [
      "Advanced cloud deployment patterns",
      "Machine learning fundamentals",
      "DevOps practices and tooling"
    ],
    "suitableCareerPaths": [
      "Senior Software Engineer",
      "Engineering Manager",
      "Solutions Architect",
      "Tech Lead"
    ],
    "suggestedJobTitles": [
      "Senior Full-Stack Engineer",
      "Cloud Solutions Architect",
      "Engineering Lead",
      "Principal Engineer"
    ],
    "disclaimer": "This analysis is AI-generated based on your profile and may not be 100% accurate. Please verify recommendations with industry professionals.",
    "aiGeneratedBy": "OpenAI GPT-4",
    "generatedAt": "2026-10-31T10:00:00Z"
  }
}
```

**Status Codes:**
- 200 OK - Analysis completed
- 400 Bad Request - Missing profile
- 503 Service Unavailable - AI service temporarily unavailable

---

## 3. Job Recommendations

### POST /jobs/recommend
Get AI-powered job recommendations based on profile.

**Request:**
```json
{
  "userId": "user_123",
  "limit": 10,
  "filters": {
    "location": "Remote",
    "salaryMin": 120000,
    "experienceLevel": "Senior"
  },
  "useMockData": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalRecommendations": 10,
    "recommendations": [
      {
        "id": "job_rec_1",
        "jobTitle": "Senior Full-Stack Engineer",
        "whySuitable": "Your expertise in React and Node.js aligns perfectly with this role's requirements. Your experience managing teams and your cloud knowledge make you an ideal candidate.",
        "requiredSkills": [
          "JavaScript/TypeScript",
          "React or Vue.js",
          "Node.js or Python",
          "SQL/NoSQL databases",
          "AWS or GCP"
        ],
        "matchingSkills": [
          "JavaScript/TypeScript",
          "React",
          "Node.js",
          "MongoDB"
        ],
        "missingSkills": [
          "AWS certification",
          "Docker/Kubernetes",
          "GraphQL in production"
        ],
        "matchPercentage": 85,
        "experienceRequirements": "5+ years of software development",
        "nextSteps": [
          "Deepen Kubernetes knowledge",
          "Complete AWS Solutions Architect certification",
          "Build a GraphQL microservices project"
        ],
        "disclaimer": "This recommendation is AI-generated. Verify job requirements with the actual job posting.",
        "isAIGenerated": true,
        "confidenceScore": 0.92
      },
      {
        "id": "job_rec_2",
        "jobTitle": "Engineering Manager",
        "whySuitable": "With your demonstrated leadership experience and technical depth, you're well-positioned for a management role.",
        "requiredSkills": [
          "Team management",
          "Technical depth",
          "Strategic thinking",
          "Communication"
        ],
        "matchingSkills": [
          "Technical depth",
          "Communication",
          "Problem-solving"
        ],
        "missingSkills": [
          "Formal management training",
          "Budgeting experience"
        ],
        "matchPercentage": 78,
        "experienceRequirements": "7+ years experience, 2+ years team lead",
        "nextSteps": [
          "Take management courses (coursera/LinkedIn Learning)",
          "Seek acting manager opportunities",
          "Read management books (The Manager's Path, etc.)"
        ],
        "disclaimer": "This recommendation is AI-generated. Verify requirements with job posting.",
        "isAIGenerated": true,
        "confidenceScore": 0.87
      }
    ]
  }
}
```

---

### GET /jobs/recommendations/:userId
Get previously generated recommendations.

**Response:** Same format as POST (cached)

---

## 4. Learning Roadmap

### POST /roadmap/generate
Generate a personalized learning roadmap.

**Request:**
```json
{
  "userId": "user_123",
  "targetRole": "Senior Full-Stack Engineer",
  "duration": 6,
  "durationUnit": "months"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "roadmap_123",
    "userId": "user_123",
    "targetRole": "Senior Full-Stack Engineer",
    "duration": 6,
    "durationUnit": "months",
    "createdAt": "2026-10-31T10:00:00Z",
    "phases": [
      {
        "phaseId": "phase_1",
        "name": "Foundation & Assessment",
        "duration": "Weeks 1-2",
        "level": "Beginner",
        "description": "Assess current skills and plan learning path",
        "tasks": [
          {
            "taskId": "task_1",
            "title": "Complete skill assessment quiz",
            "description": "Take a comprehensive quiz to identify knowledge gaps",
            "estimatedHours": 2,
            "resources": [
              {
                "title": "Skill Assessment Quiz",
                "type": "Interactive",
                "url": "https://example.com/assessment"
              }
            ],
            "completed": false
          },
          {
            "taskId": "task_2",
            "title": "Set up development environment",
            "description": "Install Docker, Node.js latest version, VS Code extensions",
            "estimatedHours": 1,
            "resources": [
              {
                "title": "Docker Installation Guide",
                "type": "Documentation",
                "url": "https://docs.docker.com/install"
              }
            ],
            "completed": true
          }
        ]
      },
      {
        "phaseId": "phase_2",
        "name": "Advanced React Patterns",
        "duration": "Weeks 3-8",
        "level": "Intermediate",
        "description": "Master advanced React concepts and patterns",
        "tasks": [
          {
            "taskId": "task_3",
            "title": "Learn React Hooks in depth",
            "description": "Study useContext, useReducer, custom hooks, performance optimization",
            "estimatedHours": 15,
            "resources": [
              {
                "title": "React Advanced Patterns Course",
                "type": "Video Course",
                "url": "https://example.com/react-patterns"
              }
            ],
            "completed": false
          }
        ]
      }
    ],
    "progressTracking": {
      "totalTasks": 45,
      "completedTasks": 2,
      "progressPercentage": 4.4
    },
    "disclaimer": "This roadmap is AI-generated. Customize based on your pace and learning style."
  }
}
```

---

### GET /roadmap/:userId
Get user's learning roadmap.

**Response:** Same format as POST

---

### PUT /roadmap/:roadmapId/task/:taskId
Mark a task as completed.

**Request:**
```json
{
  "completed": true,
  "completedAt": "2026-10-31T15:00:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "taskId": "task_1",
    "completed": true,
    "progressPercentage": 4.4
  }
}
```

---

## 5. Chat

### POST /chat
Send a message to the AI career advisor.

**Request:**
```json
{
  "userId": "user_123",
  "message": "How can I transition from manual testing to automation testing?",
  "conversationId": "conv_123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "conversationId": "conv_123",
    "messageId": "msg_456",
    "userMessage": "How can I transition from manual testing to automation testing?",
    "aiResponse": "Based on your profile as a QA professional, here's a comprehensive roadmap for transitioning to automation testing:\n\n1. **Foundation Phase (1-2 months)**\n   - Learn a programming language (Python, JavaScript, or Java)\n   - Understand test automation concepts\n   - Practice basic scripting\n\n2. **Tools & Frameworks Phase (2-3 months)**\n   - Master Selenium or Playwright\n   - Learn test automation best practices\n   - Set up CI/CD pipelines\n\n3. **Advanced Phase (3-4 months)**\n   - Build complex test suites\n   - Learn API testing\n   - Master performance testing\n\nGiven your manual testing background, you already understand test cases and edge cases. Focus on the programming aspects first.",
    "disclaimer": "This is AI-generated advice. Consider consulting with senior QA professionals for personalized guidance.",
    "timestamp": "2026-10-31T10:15:00Z"
  }
}
```

---

### GET /chat/:conversationId
Get conversation history.

**Query Parameters:**
- `limit`: Number of messages (default: 50)
- `offset`: Pagination offset (default: 0)

**Response:**
```json
{
  "success": true,
  "data": {
    "conversationId": "conv_123",
    "userId": "user_123",
    "messages": [
      {
        "messageId": "msg_123",
        "role": "user",
        "content": "How can I improve my skills?",
        "timestamp": "2026-10-31T10:00:00Z"
      },
      {
        "messageId": "msg_124",
        "role": "assistant",
        "content": "Based on your profile...",
        "disclaimer": "...",
        "timestamp": "2026-10-31T10:01:00Z"
      }
    ]
  }
}
```

---

## 6. Interview Preparation

### POST /interview/generate
Generate interview questions and preparation materials.

**Request:**
```json
{
  "userId": "user_123",
  "targetRole": "Senior Full-Stack Engineer",
  "companyType": "Startup",
  "questionCount": 15
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "interview_123",
    "userId": "user_123",
    "targetRole": "Senior Full-Stack Engineer",
    "questions": [
      {
        "questionId": "q_1",
        "question": "Tell us about your experience with microservices architecture.",
        "category": "Technical",
        "difficulty": "Intermediate",
        "sampleAnswer": "In my current role, I've designed and implemented microservices using Node.js and deployed them on Kubernetes. The benefits we saw were improved scalability and independent deployment cycles. However, we also faced challenges with distributed debugging and network latency...",
        "keyPoints": [
          "Real experience with microservices",
          "Understanding of trade-offs",
          "Specific technologies mentioned",
          "Problem-solving approach"
        ],
        "resources": [
          {
            "title": "Building Microservices by Sam Newman",
            "type": "Book"
          }
        ]
      },
      {
        "questionId": "q_2",
        "question": "Describe your approach to debugging a slow API in production.",
        "category": "Problem-Solving",
        "difficulty": "Hard",
        "sampleAnswer": "My approach is systematic: 1) Identify the slow query using APM tools, 2) Check database indexes and query execution plans, 3) Look for N+1 queries, 4) Check cache hit rates, 5) Profile the application code...",
        "keyPoints": [
          "Systematic debugging approach",
          "Use of monitoring tools",
          "Understanding of common bottlenecks",
          "Communication of findings"
        ]
      }
    ],
    "disclaimer": "These are AI-generated sample questions. Actual interviews may differ based on the company and role.",
    "practiceGuide": "Practice answering these questions out loud. Aim for 2-3 minute responses. Record yourself to improve delivery."
  }
}
```

---

### POST /interview/evaluate
Get AI feedback on your interview answer.

**Request:**
```json
{
  "questionId": "q_1",
  "userAnswer": "I've worked with microservices in my last two projects using Docker and Kubernetes..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "feedback": {
      "score": 7.5,
      "scoreOutOf": 10,
      "strengths": [
        "Good technical depth demonstrated",
        "Real project experience mentioned"
      ],
      "areasForImprovement": [
        "Could discuss trade-offs more thoroughly",
        "Add specific metrics from your projects"
      ],
      "suggestions": [
        "Mention any challenges you faced",
        "Discuss how you handled failures",
        "Share metrics: response time improvement, etc."
      ]
    }
  }
}
```

---

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| USER_NOT_FOUND | 404 | User does not exist |
| PROFILE_NOT_FOUND | 404 | User profile not found |
| INVALID_INPUT | 400 | Request validation failed |
| MISSING_REQUIRED_FIELD | 400 | Required field missing |
| UNAUTHORIZED | 401 | Authentication failed |
| FORBIDDEN | 403 | Insufficient permissions |
| CONFLICT | 409 | Resource already exists |
| RATE_LIMITED | 429 | Too many requests |
| AI_SERVICE_ERROR | 503 | OpenAI API unavailable |
| DATABASE_ERROR | 500 | Database operation failed |
| INTERNAL_ERROR | 500 | Unexpected server error |

---

## Rate Limiting

- **Limit:** 100 requests per 15 minutes per IP
- **Headers:**
  - `X-RateLimit-Limit`: Total limit
  - `X-RateLimit-Remaining`: Requests left
  - `X-RateLimit-Reset`: Reset timestamp

---

## Pagination

List endpoints support pagination:

```
?page=1&limit=20&sort=createdAt&order=desc
```

---

## Documentation Last Updated

October 31, 2026

For implementation details, see [Architecture Guide](./architecture.md).

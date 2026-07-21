# API Documentation

## Base URL
```
http://localhost:3000/api
```

Production: `https://api.learningplatform.com/api`

## Authentication
All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <access_token>
```

Tokens are provided in httpOnly cookies and must be included in requests.

---

## Auth Endpoints

### POST /auth/signup
Create a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123!",
  "fullName": "John Doe"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Signup successful",
  "data": {
    "accessToken": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "refreshToken": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "user@example.com",
      "fullName": "John Doe",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  }
}
```

**Error:** `400 Bad Request`
```json
{
  "success": false,
  "message": "Email already exists",
  "error": "EMAIL_EXISTS"
}
```

---

### POST /auth/login
Authenticate user and receive tokens.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123!"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "refreshToken": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "user@example.com",
      "fullName": "John Doe"
    }
  }
}
```

---

### GET /auth/me
Get current user info.

**Headers:** Requires Authorization

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "fullName": "John Doe",
    "phone": "+1234567890",
    "subscription": {
      "planType": "annual_35",
      "status": "active",
      "endDate": "2025-01-15T10:30:00Z"
    }
  }
}
```

---

### POST /auth/refresh
Refresh access token using refresh token.

**Request:**
```json
{
  "refreshToken": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "expiresIn": 3600
  }
}
```

---

### POST /auth/logout
Logout user and invalidate tokens.

**Headers:** Requires Authorization

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

## Course Endpoints

### GET /courses
List all available languages and levels.

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "languages": [
      {
        "id": "lang-001",
        "code": "en",
        "nameEnglish": "English",
        "nameNative": "English",
        "levels": [
          {
            "id": "level-001",
            "code": "A1",
            "name": "Beginner"
          }
        ]
      }
    ]
  }
}
```

---

### GET /courses/:language/:level
Get all units for a language and level.

**Path Params:**
- `language` - Language code (en, zh, es, etc.)
- `level` - Proficiency level (A1, A2, B1, B2, C1, C2)

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "units": [
      {
        "id": "unit-001",
        "number": 1,
        "title": "Introduction to English",
        "description": "Learn basic greetings and phrases",
        "skills": ["listening", "reading"],
        "estimatedDuration": 45,
        "progress": {
          "status": "in_progress",
          "percentComplete": 60
        }
      }
    ]
  }
}
```

---

### GET /units/:unitId
Get unit content and lessons.

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "unit": {
      "id": "unit-001",
      "title": "Introduction to English",
      "lessons": [
        {
          "id": "lesson-001",
          "sequence": 1,
          "type": "text",
          "title": "Greetings",
          "content": "Hello, how are you?"
        },
        {
          "id": "lesson-002",
          "sequence": 2,
          "type": "audio",
          "title": "Pronunciation",
          "audioUrl": "https://s3.amazonaws.com/audio.mp3"
        }
      ]
    }
  }
}
```

---

## Assessment Endpoints

### POST /assessments/submit
Submit unit test or assessment.

**Headers:** Requires Authorization

**Request:**
```json
{
  "assessmentId": "test-001",
  "assessmentType": "unit_test",
  "responses": [
    {
      "questionId": "q-001",
      "responseType": "multiple_choice",
      "responseData": {
        "selectedOption": "b"
      }
    },
    {
      "questionId": "q-002",
      "responseType": "text",
      "responseData": {
        "text": "My answer here"
      }
    }
  ]
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Assessment submitted for grading",
  "data": {
    "attemptId": "attempt-001",
    "status": "submitted"
  }
}
```

---

### POST /assessments/speaking/submit
Submit speaking assessment (audio).

**Headers:** Requires Authorization, Content-Type: multipart/form-data

**Request:**
- `assessmentId` - Assessment ID
- `questionId` - Question ID
- `audio` - Audio file (WAV, MP3)

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Audio submitted for processing",
  "data": {
    "responseId": "resp-001",
    "status": "processing",
    "estimatedWaitTime": 30
  }
}
```

---

### GET /assessments/:attemptId/results
Get assessment results and scores.

**Headers:** Requires Authorization

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "summary": {
      "totalPoints": 75,
      "maxPoints": 100,
      "percentScore": 75,
      "passFail": "pass"
    },
    "skillBreakdown": {
      "listening": {
        "score": 20,
        "maxScore": 25,
        "percent": 80
      },
      "reading": {
        "score": 25,
        "maxScore": 25,
        "percent": 100
      },
      "speaking": {
        "score": 18,
        "maxScore": 25,
        "percent": 72,
        "status": "pending_review"
      },
      "writing": {
        "score": 12,
        "maxScore": 25,
        "percent": 48
      }
    },
    "questionScores": [
      {
        "questionId": "q-001",
        "score": 10,
        "maxScore": 10,
        "criteria": [
          {
            "name": "Accuracy",
            "score": 5,
            "maxScore": 5,
            "feedback": "Perfect answer"
          }
        ]
      }
    ],
    "recommendations": [
      "Focus on improving writing skills",
      "Practice more speaking exercises"
    ]
  }
}
```

---

### GET /assessments/mock-exams
List available mock exams.

**Headers:** Requires Authorization

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "exams": [
      {
        "id": "exam-001",
        "name": "IELTS Academic",
        "language": "en",
        "level": "B2",
        "totalPoints": 160,
        "durationMinutes": 180,
        "sections": [
          {
            "name": "Listening",
            "points": 40
          },
          {
            "name": "Reading",
            "points": 40
          },
          {
            "name": "Writing",
            "points": 40
          },
          {
            "name": "Speaking",
            "points": 40
          }
        ]
      }
    ]
  }
}
```

---

## User Progress Endpoints

### GET /progress/summary
Get user's overall learning progress.

**Headers:** Requires Authorization

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "totalUnitsCompleted": 12,
    "totalUnitsInProgress": 3,
    "averageScore": 78,
    "byLanguage": {
      "en": {
        "completed": 8,
        "inProgress": 2,
        "averageScore": 82
      },
      "zh": {
        "completed": 4,
        "inProgress": 1,
        "averageScore": 74
      }
    }
  }
}
```

---

### GET /progress/:language/:level
Get progress for specific language and level.

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "language": "en",
    "level": "B1",
    "totalUnits": 12,
    "completedUnits": 8,
    "percentComplete": 67,
    "units": [
      {
        "unitId": "unit-001",
        "title": "Unit 1",
        "status": "completed",
        "completedAt": "2024-01-10T15:30:00Z"
      }
    ]
  }
}
```

---

## Subscription Endpoints

### GET /subscriptions/plans
Get all subscription plans.

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "plans": [
      {
        "id": "plan-001",
        "name": "Monthly",
        "price": 500,
        "currency": "USD",
        "durationDays": 30,
        "features": ["All languages", "All levels", "AI assessment"]
      }
    ]
  }
}
```

---

### POST /subscriptions/checkout
Create Stripe checkout session.

**Headers:** Requires Authorization

**Request:**
```json
{
  "planId": "plan-001"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "sessionId": "cs_test_...",
    "checkoutUrl": "https://checkout.stripe.com/pay/cs_test_..."
  }
}
```

---

### GET /subscriptions/current
Get user's current subscription.

**Headers:** Requires Authorization

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "planType": "annual_35",
    "status": "active",
    "startDate": "2024-01-15",
    "endDate": "2025-01-15",
    "autoRenew": true,
    "daysRemaining": 365
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error",
  "error": "VALIDATION_ERROR",
  "details": {
    "email": "Invalid email format"
  }
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Unauthorized",
  "error": "UNAUTHORIZED"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied",
  "error": "ACCESS_DENIED"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found",
  "error": "NOT_FOUND"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error",
  "error": "INTERNAL_SERVER_ERROR"
}
```

---

## Rate Limiting

All endpoints are rate-limited:
- Public endpoints: 100 requests/minute
- Authenticated endpoints: 1000 requests/minute
- Payment endpoints: 50 requests/minute

Rate limit info in response headers:
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1234567890
```

---

## Response Format

All API responses follow this format:

```json
{
  "success": boolean,
  "message": string,
  "data": any | null,
  "error": string | null
}
```

---

**Last Updated**: 2024
**Status**: MVP API Design (Implementation in progress)

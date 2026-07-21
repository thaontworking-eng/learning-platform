# Authentication System

## Overview

Complete JWT-based authentication system with:
- Email/password signup and login
- Access tokens (1 hour expiration)
- Refresh tokens (7 days expiration)
- Token refresh mechanism
- Protected routes

## API Endpoints

### POST /api/auth/signup
Create a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "fullName": "John Doe"
}
```

**Response:** 201 Created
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

**Error:** 409 Conflict (Email exists)
```json
{
  "success": false,
  "message": "Email already exists",
  "error": "EMAIL_EXISTS"
}
```

---

### POST /api/auth/login
Authenticate and get tokens.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response:** 200 OK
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

**Error:** 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid email or password",
  "error": "INVALID_CREDENTIALS"
}
```

---

### GET /api/auth/me
Get current user information.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "fullName": "John Doe",
    "phone": "+1234567890",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

**Error:** 401 Unauthorized
```json
{
  "success": false,
  "message": "Unauthorized",
  "error": "UNAUTHORIZED"
}
```

---

### POST /api/auth/refresh
Refresh access token.

**Request:**
```json
{
  "refreshToken": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

**Response:** 200 OK
```json
{
  "success": true,
  "message": "Token refreshed",
  "data": {
    "accessToken": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "expiresIn": 3600
  }
}
```

**Error:** 401 Unauthorized (Invalid token)
```json
{
  "success": false,
  "message": "Invalid refresh token",
  "error": "INVALID_TOKEN"
}
```

---

### POST /api/auth/logout
Logout user.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:** 200 OK
```json
{
  "success": true,
  "message": "Logout successful",
  "data": {}
}
```

---

## Environment Variables

Required in `.env.local`:

```env
# JWT secrets (min 32 characters)
JWT_SECRET=your-secret-key-must-be-at-least-32-characters-long
JWT_REFRESH_SECRET=your-refresh-secret-key-must-be-at-least-32-characters-long

# Database (will use later)
DATABASE_URL=postgresql://user:password@localhost:5432/learning_platform
```

---

## Testing Auth API

### Using cURL

**Signup:**
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123",
    "fullName": "Test User"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123"
  }'
```

**Get User (with token):**
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

**Refresh Token:**
```bash
curl -X POST http://localhost:3000/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "YOUR_REFRESH_TOKEN"
  }'
```

---

### Using Postman

1. Create a new request collection
2. Set `{{baseUrl}}` to `http://localhost:3000`
3. Set `{{accessToken}}` and `{{refreshToken}}` as environment variables

**Signup Request:**
- Method: POST
- URL: `{{baseUrl}}/api/auth/signup`
- Body (JSON):
```json
{
  "email": "user@example.com",
  "password": "Password123",
  "fullName": "John Doe"
}
```

**Login Request:**
- Method: POST
- URL: `{{baseUrl}}/api/auth/login`
- Body (JSON):
```json
{
  "email": "user@example.com",
  "password": "Password123"
}
```

**Me Request (Protected):**
- Method: GET
- URL: `{{baseUrl}}/api/auth/me`
- Headers:
  - Authorization: `Bearer {{accessToken}}`

---

## Frontend Integration

### Using Zustand Store

```typescript
import { useAuthStore } from '@/store/authStore'

// In a component
const { user, login, logout, signup } = useAuthStore()

// Login
await login('user@example.com', 'password123')

// Signup
await signup('user@example.com', 'password123', 'John Doe')

// Logout
await logout()

// Check auth status
if (user) {
  console.log('User is authenticated:', user.email)
}
```

### Using useAuth Hook

```typescript
import { useAuth } from '@/hooks/useAuth'

// In a component
const { user, isLoading, login, logout, isAuthenticated } = useAuth()

if (isAuthenticated) {
  return <div>Welcome, {user?.fullName}</div>
}
```

### Protected Routes

```typescript
'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'

export default function ProtectedPage() {
  const router = useRouter()
  const { user, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/auth/login')
    }
  }, [user, isLoading])

  if (isLoading) return <div>Loading...</div>
  if (!user) return null

  return <div>Protected content here</div>
}
```

---

## Token Management

### Access Token
- **Expiration**: 1 hour
- **Usage**: Include in `Authorization: Bearer <token>` header for protected endpoints
- **Storage**: localStorage (consider httpOnly cookies for production)

### Refresh Token
- **Expiration**: 7 days
- **Usage**: Used to get new access token when expired
- **Storage**: localStorage (consider httpOnly cookies for production)

### Token Refresh Flow

```
1. User makes request with access token
2. If token expired (401), client uses refresh token
3. Call POST /api/auth/refresh with refresh token
4. Get new access token
5. Retry original request with new token
```

This is handled automatically by the Axios interceptor in `utils/api.ts`.

---

## Security Considerations

### Current Implementation
- ✅ Passwords hashed with bcrypt (10 rounds)
- ✅ JWT tokens with HS256 algorithm
- ✅ Token expiration (1h access, 7d refresh)
- ✅ Password minimum 8 characters
- ✅ Email validation

### Production Improvements Needed
- [ ] Use httpOnly cookies instead of localStorage
- [ ] Implement token blacklist/revocation (Redis)
- [ ] Add rate limiting on auth endpoints
- [ ] Add CORS configuration
- [ ] Use HTTPS only
- [ ] Implement refresh token rotation
- [ ] Add audit logging
- [ ] Add email verification
- [ ] Add password reset flow
- [ ] Consider OAuth integration (Google, GitHub)

---

## Validation Rules

### Signup
- Email: Valid email format required
- Password: Min 8 characters
- Full Name: Min 2 characters

### Login
- Email: Valid email format required
- Password: Non-empty

### Email Uniqueness
- Each email can only be registered once
- Case-insensitive uniqueness check

---

## Common Errors

| Code | Message | Solution |
|------|---------|----------|
| EMAIL_EXISTS | Email already registered | Use different email or login instead |
| INVALID_CREDENTIALS | Email or password incorrect | Double-check credentials |
| INVALID_TOKEN | Refresh token invalid or expired | Re-login required |
| VALIDATION_ERROR | Input validation failed | Check request format |
| UNAUTHORIZED | Missing or invalid access token | Include Bearer token in header |

---

## Next Steps

1. ✅ Auth API routes implemented
2. ✅ Login/Signup components created
3. ⏳ Database integration (PostgreSQL)
4. ⏳ Stripe subscription integration
5. ⏳ Email verification flow
6. ⏳ Password reset flow
7. ⏳ OAuth social login
8. ⏳ Production security hardening

---

**Status**: Phase 2 - Auth API Complete
**Last Updated**: 2024

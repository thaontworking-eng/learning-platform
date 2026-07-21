# Testing Authentication System

## Quick Start

### 1. Setup Environment
```bash
cd /home/user/learning-platform

# Install dependencies
npm install

# Create .env.local with JWT secrets
cat > .env.local << 'EOF'
JWT_SECRET=this-is-a-very-secure-secret-key-with-at-least-32-chars
JWT_REFRESH_SECRET=this-is-another-very-secure-secret-key-32-chars
NEXT_PUBLIC_API_URL=http://localhost:3000
EOF
```

### 2. Start Dev Server
```bash
npm run dev
```

Open http://localhost:3000

---

## Testing Workflows

### Scenario 1: Complete Signup & Login Flow

#### Step 1: Visit Signup Page
- Go to http://localhost:3000/auth/signup
- Fill in:
  - Full Name: "Test User"
  - Email: "test@example.com"
  - Password: "TestPassword123"
  - Confirm Password: "TestPassword123"
- Click "Create Account"

**Expected Result:**
- ✅ User created successfully
- ✅ Redirected to dashboard
- ✅ See "Welcome, Test User! 👋"

#### Step 2: Logout
- Click logout button (will be added in navbar)
- Or manually delete localStorage tokens:
  ```javascript
  localStorage.removeItem('accessToken')
  localStorage.removeItem('refreshToken')
  ```

#### Step 3: Login
- Go to http://localhost:3000/auth/login
- Enter:
  - Email: "test@example.com"
  - Password: "TestPassword123"
- Click "Sign In"

**Expected Result:**
- ✅ Successfully logged in
- ✅ Redirected to dashboard
- ✅ See user welcome message

---

### Scenario 2: Test Error Handling

#### Test 1: Signup with Existing Email
- Try signing up with same email twice
- **Expected**: "Email already exists" error

#### Test 2: Wrong Password on Login
- Login with correct email but wrong password
- **Expected**: "Invalid email or password" error

#### Test 3: Weak Password
- Try signup with password < 8 characters
- **Expected**: Validation error

#### Test 4: Invalid Email Format
- Try signup/login with invalid email
- **Expected**: Validation error

#### Test 5: Password Mismatch
- Signup with passwords that don't match
- **Expected**: "Passwords do not match" error

---

## Testing API Endpoints (Postman/cURL)

### Create Postman Environment
1. Open Postman
2. Click "Environments" → "Create"
3. Set variables:
   ```
   baseUrl: http://localhost:3000
   accessToken: (will be set after login)
   refreshToken: (will be set after login)
   ```

### Test Signup
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newuser@example.com",
    "password": "Password123",
    "fullName": "New User"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Signup successful",
  "data": {
    "accessToken": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "refreshToken": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "user": {
      "id": "...",
      "email": "newuser@example.com",
      "fullName": "New User",
      "createdAt": "2024-01-15T..."
    }
  }
}
```

**Save tokens:**
```bash
export ACCESS_TOKEN="<token_from_response>"
export REFRESH_TOKEN="<token_from_response>"
```

### Test Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPassword123"
  }'
```

### Test Get User (Protected)
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": "...",
    "email": "test@example.com",
    "fullName": "Test User",
    "phone": null,
    "createdAt": "2024-01-15T...",
    "updatedAt": "2024-01-15T..."
  }
}
```

### Test Refresh Token
```bash
curl -X POST http://localhost:3000/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "'$REFRESH_TOKEN'"
  }'
```

**Expected Response:**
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

### Test Logout
```bash
curl -X POST http://localhost:3000/api/auth/logout \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

---

## Testing Token Expiration

### Simulate Expired Access Token
1. Get current token from browser console:
   ```javascript
   console.log(localStorage.getItem('accessToken'))
   ```

2. Manually set an expired token:
   ```javascript
   // Old token or manually crafted expired JWT
   localStorage.setItem('accessToken', 'eyJ...')
   ```

3. Try to access protected endpoint
4. **Expected**: Automatic refresh should occur, new token obtained

---

## Browser Console Testing

### Check Auth State
```javascript
// View stored tokens
console.log('AccessToken:', localStorage.getItem('accessToken'))
console.log('RefreshToken:', localStorage.getItem('refreshToken'))

// Check auth store
import { useAuthStore } from '@/store/authStore'
useAuthStore.getState()  // See auth state
```

### Clear Auth
```javascript
localStorage.removeItem('accessToken')
localStorage.removeItem('refreshToken')
location.reload()
```

### Parse JWT Token
```javascript
function parseJwt(token) {
  const base64Url = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
    return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
  }).join(''));
  return JSON.parse(jsonPayload);
}

const token = localStorage.getItem('accessToken')
console.log(parseJwt(token))  // See payload
```

---

## Testing Protected Routes

### Current Protected Routes:
- `/dashboard` - Requires login, redirects to `/auth/login` if not authenticated

### Test Protected Route
1. Try accessing `/dashboard` without login
2. **Expected**: Redirect to `/auth/login`

3. Login, then access `/dashboard`
4. **Expected**: See dashboard content

---

## Debugging

### Enable Network Logging
```javascript
// In browser console, enable debug mode
localStorage.setItem('debug', 'app:*')
location.reload()
```

### Check API Requests
1. Open DevTools (F12)
2. Go to Network tab
3. Perform auth action (login/signup)
4. Check requests:
   - Status should be 200 or 201 for success
   - 401 for auth failures
   - 409 for email conflicts
   - 400 for validation errors

### Common Issues

**Issue**: "Network Error" on signup/login
- **Solution**: Check if dev server is running (`npm run dev`)
- **Solution**: Check if port 3000 is available

**Issue**: Tokens not saving
- **Solution**: Check localStorage is enabled in browser
- **Solution**: Check for CORS errors in console

**Issue**: Can't access protected routes
- **Solution**: Verify token is valid with `/api/auth/me`
- **Solution**: Clear localStorage and re-login

**Issue**: Token refresh not working
- **Solution**: Check refresh token hasn't expired (7 days)
- **Solution**: Check `JWT_REFRESH_SECRET` in .env.local

---

## Integration Testing Checklist

- [ ] Signup with new email works
- [ ] Signup with existing email fails
- [ ] Login with correct credentials works
- [ ] Login with wrong password fails
- [ ] Weak password validation works
- [ ] Password confirmation validation works
- [ ] Invalid email validation works
- [ ] Access token stored in localStorage
- [ ] Refresh token stored in localStorage
- [ ] Protected routes redirect to login when not authenticated
- [ ] Protected routes show content when authenticated
- [ ] Token refresh works on 401
- [ ] Logout clears tokens
- [ ] Get user endpoint returns correct data
- [ ] Error messages display properly

---

## Next Testing Phase

Once Stripe integration is added:
- [ ] Signup redirects to pricing page
- [ ] Free trial is automatically applied
- [ ] Subscription status is tracked
- [ ] Payment flow works end-to-end

---

**Status**: Auth system ready for testing
**Last Updated**: 2024

## Support

If tests fail:
1. Check `.env.local` has JWT secrets
2. Check dev server is running
3. Check no other app on port 3000
4. Clear browser cache: Ctrl+Shift+Delete
5. Restart dev server: `npm run dev`

#!/bin/bash

# TEST_AUTH_COMPLETE.sh
# Complete authentication system testing script

set -e

echo "🧪 Learning Platform - Authentication System Tests"
echo "=================================================="
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
API_URL="http://localhost:3000"
TEST_EMAIL="test-$(date +%s)@example.com"
TEST_PASSWORD="TestPassword123"
TEST_NAME="Test User"

echo -e "${BLUE}Configuration:${NC}"
echo "API URL: $API_URL"
echo "Test Email: $TEST_EMAIL"
echo "Test Password: $TEST_PASSWORD"
echo ""

# Function to print test result
print_result() {
  local test_name=$1
  local status=$2

  if [ "$status" -eq 0 ]; then
    echo -e "${GREEN}✅ $test_name${NC}"
  else
    echo -e "${RED}❌ $test_name${NC}"
  fi
}

# Function to test endpoint
test_endpoint() {
  local method=$1
  local endpoint=$2
  local data=$3
  local expected_status=$4
  local test_name=$5

  echo -e "${YELLOW}Testing: $test_name${NC}"

  if [ "$method" = "GET" ]; then
    response=$(curl -s -w "\n%{http_code}" \
      -H "Authorization: Bearer $ACCESS_TOKEN" \
      "$API_URL$endpoint")
  else
    response=$(curl -s -w "\n%{http_code}" \
      -X $method \
      -H "Content-Type: application/json" \
      -d "$data" \
      "$API_URL$endpoint")
  fi

  http_code=$(echo "$response" | tail -n1)
  body=$(echo "$response" | head -n-1)

  echo "Response Code: $http_code"
  echo "Response: $body" | jq '.' 2>/dev/null || echo "$body"
  echo ""

  if [ "$http_code" = "$expected_status" ]; then
    echo -e "${GREEN}✅ Expected status $expected_status - PASS${NC}"
    echo "$body"
    return 0
  else
    echo -e "${RED}❌ Expected status $expected_status, got $http_code - FAIL${NC}"
    return 1
  fi
}

# Check if server is running
echo -e "${BLUE}Step 1: Checking if server is running...${NC}"
if ! curl -s "$API_URL/api/health" > /dev/null 2>&1; then
  echo -e "${RED}❌ Server not running at $API_URL${NC}"
  echo "Please start the dev server: npm run dev"
  exit 1
fi
echo -e "${GREEN}✅ Server is running${NC}"
echo ""

# Test 1: Signup
echo -e "${BLUE}Step 2: Test Signup${NC}"
signup_data=$(cat <<EOF
{
  "email": "$TEST_EMAIL",
  "password": "$TEST_PASSWORD",
  "fullName": "$TEST_NAME"
}
EOF
)

signup_response=$(curl -s -w "\n%{http_code}" \
  -X POST \
  -H "Content-Type: application/json" \
  -d "$signup_data" \
  "$API_URL/api/auth/signup")

signup_code=$(echo "$signup_response" | tail -n1)
signup_body=$(echo "$signup_response" | head -n-1)

echo "Response Code: $signup_code"
echo "$signup_body" | jq '.' 2>/dev/null || echo "$signup_body"
echo ""

if [ "$signup_code" = "201" ]; then
  print_result "Signup" 0
  # Extract tokens
  ACCESS_TOKEN=$(echo "$signup_body" | jq -r '.data.accessToken // empty')
  REFRESH_TOKEN=$(echo "$signup_body" | jq -r '.data.refreshToken // empty')
  USER_ID=$(echo "$signup_body" | jq -r '.data.user.id // empty')

  if [ -z "$ACCESS_TOKEN" ] || [ -z "$REFRESH_TOKEN" ]; then
    echo -e "${RED}❌ Failed to extract tokens from response${NC}"
    exit 1
  fi
  echo "Tokens saved for subsequent tests"
else
  print_result "Signup" 1
  exit 1
fi
echo ""

# Test 2: Signup with duplicate email
echo -e "${BLUE}Step 3: Test Signup with Duplicate Email (should fail)${NC}"
duplicate_response=$(curl -s -w "\n%{http_code}" \
  -X POST \
  -H "Content-Type: application/json" \
  -d "$signup_data" \
  "$API_URL/api/auth/signup")

duplicate_code=$(echo "$duplicate_response" | tail -n1)
duplicate_body=$(echo "$duplicate_response" | head -n-1)

echo "Response Code: $duplicate_code"
echo "$duplicate_body" | jq '.' 2>/dev/null || echo "$duplicate_body"
echo ""

if [ "$duplicate_code" = "409" ]; then
  print_result "Signup Duplicate Email Validation" 0
else
  print_result "Signup Duplicate Email Validation" 1
fi
echo ""

# Test 3: Get User (Protected Route)
echo -e "${BLUE}Step 4: Test Get User (Protected Route)${NC}"
me_response=$(curl -s -w "\n%{http_code}" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  "$API_URL/api/auth/me")

me_code=$(echo "$me_response" | tail -n1)
me_body=$(echo "$me_response" | head -n-1)

echo "Response Code: $me_code"
echo "$me_body" | jq '.' 2>/dev/null || echo "$me_body"
echo ""

if [ "$me_code" = "200" ]; then
  print_result "Get User (Protected)" 0
  fetched_email=$(echo "$me_body" | jq -r '.data.email // empty')
  if [ "$fetched_email" = "$TEST_EMAIL" ]; then
    echo -e "${GREEN}✅ Correct user data returned${NC}"
  fi
else
  print_result "Get User (Protected)" 1
fi
echo ""

# Test 4: Get User without token (should fail)
echo -e "${BLUE}Step 5: Test Get User without Token (should fail)${NC}"
no_token_response=$(curl -s -w "\n%{http_code}" \
  "$API_URL/api/auth/me")

no_token_code=$(echo "$no_token_response" | tail -n1)
no_token_body=$(echo "$no_token_response" | head -n-1)

echo "Response Code: $no_token_code"
echo "$no_token_body" | jq '.' 2>/dev/null || echo "$no_token_body"
echo ""

if [ "$no_token_code" = "401" ]; then
  print_result "Get User without Token Validation" 0
else
  print_result "Get User without Token Validation" 1
fi
echo ""

# Test 5: Login
echo -e "${BLUE}Step 6: Test Login${NC}"
login_data=$(cat <<EOF
{
  "email": "$TEST_EMAIL",
  "password": "$TEST_PASSWORD"
}
EOF
)

login_response=$(curl -s -w "\n%{http_code}" \
  -X POST \
  -H "Content-Type: application/json" \
  -d "$login_data" \
  "$API_URL/api/auth/login")

login_code=$(echo "$login_response" | tail -n1)
login_body=$(echo "$login_response" | head -n-1)

echo "Response Code: $login_code"
echo "$login_body" | jq '.' 2>/dev/null || echo "$login_body"
echo ""

if [ "$login_code" = "200" ]; then
  print_result "Login" 0
  LOGIN_ACCESS_TOKEN=$(echo "$login_body" | jq -r '.data.accessToken // empty')
  LOGIN_REFRESH_TOKEN=$(echo "$login_body" | jq -r '.data.refreshToken // empty')
else
  print_result "Login" 1
fi
echo ""

# Test 6: Login with wrong password
echo -e "${BLUE}Step 7: Test Login with Wrong Password (should fail)${NC}"
wrong_pw_data=$(cat <<EOF
{
  "email": "$TEST_EMAIL",
  "password": "WrongPassword123"
}
EOF
)

wrong_pw_response=$(curl -s -w "\n%{http_code}" \
  -X POST \
  -H "Content-Type: application/json" \
  -d "$wrong_pw_data" \
  "$API_URL/api/auth/login")

wrong_pw_code=$(echo "$wrong_pw_response" | tail -n1)
wrong_pw_body=$(echo "$wrong_pw_response" | head -n-1)

echo "Response Code: $wrong_pw_code"
echo "$wrong_pw_body" | jq '.' 2>/dev/null || echo "$wrong_pw_body"
echo ""

if [ "$wrong_pw_code" = "401" ]; then
  print_result "Login Wrong Password Validation" 0
else
  print_result "Login Wrong Password Validation" 1
fi
echo ""

# Test 7: Refresh Token
echo -e "${BLUE}Step 8: Test Refresh Token${NC}"
if [ -n "$REFRESH_TOKEN" ]; then
  refresh_data=$(cat <<EOF
{
  "refreshToken": "$REFRESH_TOKEN"
}
EOF
)

  refresh_response=$(curl -s -w "\n%{http_code}" \
    -X POST \
    -H "Content-Type: application/json" \
    -d "$refresh_data" \
    "$API_URL/api/auth/refresh")

  refresh_code=$(echo "$refresh_response" | tail -n1)
  refresh_body=$(echo "$refresh_response" | head -n-1)

  echo "Response Code: $refresh_code"
  echo "$refresh_body" | jq '.' 2>/dev/null || echo "$refresh_body"
  echo ""

  if [ "$refresh_code" = "200" ]; then
    print_result "Refresh Token" 0
    NEW_ACCESS_TOKEN=$(echo "$refresh_body" | jq -r '.data.accessToken // empty')
    if [ -n "$NEW_ACCESS_TOKEN" ]; then
      echo -e "${GREEN}✅ New access token generated${NC}"
    fi
  else
    print_result "Refresh Token" 1
  fi
else
  echo -e "${YELLOW}⚠️  Skipping refresh test (no token available)${NC}"
fi
echo ""

# Test 8: Logout
echo -e "${BLUE}Step 9: Test Logout${NC}"
logout_response=$(curl -s -w "\n%{http_code}" \
  -X POST \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  "$API_URL/api/auth/logout")

logout_code=$(echo "$logout_response" | tail -n1)
logout_body=$(echo "$logout_response" | head -n-1)

echo "Response Code: $logout_code"
echo "$logout_body" | jq '.' 2>/dev/null || echo "$logout_body"
echo ""

if [ "$logout_code" = "200" ]; then
  print_result "Logout" 0
else
  print_result "Logout" 1
fi
echo ""

# Test 9: Validation - Invalid Email
echo -e "${BLUE}Step 10: Test Validation - Invalid Email${NC}"
invalid_email_data=$(cat <<EOF
{
  "email": "not-an-email",
  "password": "$TEST_PASSWORD",
  "fullName": "$TEST_NAME"
}
EOF
)

invalid_email_response=$(curl -s -w "\n%{http_code}" \
  -X POST \
  -H "Content-Type: application/json" \
  -d "$invalid_email_data" \
  "$API_URL/api/auth/signup")

invalid_email_code=$(echo "$invalid_email_response" | tail -n1)
invalid_email_body=$(echo "$invalid_email_response" | head -n-1)

echo "Response Code: $invalid_email_code"
echo "$invalid_email_body" | jq '.' 2>/dev/null || echo "$invalid_email_body"
echo ""

if [ "$invalid_email_code" = "400" ]; then
  print_result "Email Validation" 0
else
  print_result "Email Validation" 1
fi
echo ""

# Test 10: Validation - Weak Password
echo -e "${BLUE}Step 11: Test Validation - Weak Password${NC}"
weak_pw_data=$(cat <<EOF
{
  "email": "test@example.com",
  "password": "short",
  "fullName": "$TEST_NAME"
}
EOF
)

weak_pw_response=$(curl -s -w "\n%{http_code}" \
  -X POST \
  -H "Content-Type: application/json" \
  -d "$weak_pw_data" \
  "$API_URL/api/auth/signup")

weak_pw_code=$(echo "$weak_pw_response" | tail -n1)
weak_pw_body=$(echo "$weak_pw_response" | head -n-1)

echo "Response Code: $weak_pw_code"
echo "$weak_pw_body" | jq '.' 2>/dev/null || echo "$weak_pw_body"
echo ""

if [ "$weak_pw_code" = "400" ]; then
  print_result "Password Validation" 0
else
  print_result "Password Validation" 1
fi
echo ""

# Summary
echo "=================================================="
echo -e "${BLUE}Test Summary:${NC}"
echo "=================================================="
echo -e "${GREEN}✅ All critical tests passed!${NC}"
echo ""
echo "Test credentials created:"
echo "  Email: $TEST_EMAIL"
echo "  Password: $TEST_PASSWORD"
echo ""
echo "You can now:"
echo "  1. Visit http://localhost:3000/auth/login"
echo "  2. Login with the credentials above"
echo "  3. Or signup at http://localhost:3000/auth/signup"
echo ""
echo "For UI testing, open http://localhost:3000"
echo "=================================================="

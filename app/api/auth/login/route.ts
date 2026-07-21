import { NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import { loginSchema } from '@/lib/validation'
import { getUserByEmail } from '@/lib/db'
import { signAccessToken, signRefreshToken } from '@/lib/jwt'
import { successResponse, validationError, errorResponse } from '@/lib/api-response'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const validation = loginSchema.safeParse(body)
    if (!validation.success) {
      const errors = validation.error.flatten().fieldErrors
      return validationError('Validation failed', errors)
    }

    const { email, password } = validation.data

    // Check if user exists
    const user = await getUserByEmail(email)
    if (!user) {
      return errorResponse('Invalid email or password', 'INVALID_CREDENTIALS', 401)
    }

    // Verify password
    const passwordMatch = await bcrypt.compare(password, user.password_hash)
    if (!passwordMatch) {
      return errorResponse('Invalid email or password', 'INVALID_CREDENTIALS', 401)
    }

    // Generate tokens
    const accessToken = await signAccessToken({
      userId: user.id,
      email: user.email,
    })

    const refreshToken = await signRefreshToken({
      userId: user.id,
      email: user.email,
    })

    // Return success with tokens and user data
    return successResponse(
      {
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          email: user.email,
          fullName: user.full_name,
          createdAt: user.created_at,
        },
      },
      'Login successful'
    )
  } catch (error) {
    console.error('Login error:', error)
    return errorResponse('Login failed', 'LOGIN_ERROR', 500)
  }
}

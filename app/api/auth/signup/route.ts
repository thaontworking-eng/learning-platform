import { NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import { signupSchema } from '@/lib/validation'
import { getUserByEmail, createUser } from '@/lib/db'
import { signAccessToken, signRefreshToken } from '@/lib/jwt'
import { successResponse, validationError, errorResponse } from '@/lib/api-response'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const validation = signupSchema.safeParse(body)
    if (!validation.success) {
      const errors = validation.error.flatten().fieldErrors
      return validationError('Validation failed', errors)
    }

    const { email, password, fullName } = validation.data

    // Check if user already exists
    const existingUser = await getUserByEmail(email)
    if (existingUser) {
      return errorResponse('Email already exists', 'EMAIL_EXISTS', 409)
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10)

    // Create user
    const user = await createUser(email, passwordHash, fullName)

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
          fullName: user.fullName,
          createdAt: user.createdAt,
        },
      },
      'Signup successful',
      201
    )
  } catch (error) {
    console.error('Signup error:', error)
    return errorResponse('Signup failed', 'SIGNUP_ERROR', 500)
  }
}

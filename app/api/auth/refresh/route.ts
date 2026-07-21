import { NextRequest } from 'next/server'
import { refreshTokenSchema } from '@/lib/validation'
import { verifyRefreshToken, signAccessToken } from '@/lib/jwt'
import { successResponse, validationError, errorResponse } from '@/lib/api-response'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const validation = refreshTokenSchema.safeParse(body)
    if (!validation.success) {
      const errors = validation.error.flatten().fieldErrors
      return validationError('Validation failed', errors)
    }

    const { refreshToken } = validation.data

    // Verify refresh token
    const payload = await verifyRefreshToken(refreshToken)
    if (!payload) {
      return errorResponse('Invalid refresh token', 'INVALID_TOKEN', 401)
    }

    // Generate new access token
    const accessToken = await signAccessToken({
      userId: payload.userId,
      email: payload.email,
    })

    return successResponse(
      {
        accessToken,
        expiresIn: 3600, // 1 hour
      },
      'Token refreshed'
    )
  } catch (error) {
    console.error('Refresh token error:', error)
    return errorResponse('Token refresh failed', 'REFRESH_ERROR', 500)
  }
}

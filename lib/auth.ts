import { NextRequest } from 'next/server'
import { verifyAccessToken, JWTPayload } from './jwt'

export interface AuthResult {
  valid: boolean
  userId?: string
  email?: string
  error?: string
}

export async function verifyAuth(req: NextRequest): Promise<AuthResult> {
  try {
    const authHeader = req.headers.get('Authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return { valid: false, error: 'Missing or invalid authorization header' }
    }

    const token = authHeader.slice(7) // Remove 'Bearer ' prefix
    const payload = await verifyAccessToken(token)

    if (!payload) {
      return { valid: false, error: 'Invalid or expired token' }
    }

    return {
      valid: true,
      userId: payload.userId,
      email: payload.email,
    }
  } catch (error) {
    console.error('Auth verification error:', error)
    return { valid: false, error: 'Authentication failed' }
  }
}

import { NextRequest } from 'next/server'
import { requireAuth } from '@/lib/auth-middleware'
import { successResponse, unauthorizedResponse } from '@/lib/api-response'

export async function POST(request: NextRequest) {
  try {
    // Verify auth
    const authUser = await requireAuth(request)
    if (!authUser) {
      return unauthorizedResponse()
    }

    // In a real app with token blacklisting/revocation:
    // - Add token to blacklist in Redis
    // - Set expiration based on token's exp claim
    // For now, logout is handled client-side by removing tokens

    return successResponse(
      {},
      'Logout successful'
    )
  } catch (error) {
    console.error('Logout error:', error)
    return unauthorizedResponse()
  }
}

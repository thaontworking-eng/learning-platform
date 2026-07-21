import { NextRequest } from 'next/server'
import { requireAuth } from '@/lib/auth-middleware'
import { getUserById } from '@/lib/db'
import { successResponse, unauthorizedResponse } from '@/lib/api-response'

export async function GET(request: NextRequest) {
  try {
    // Verify auth
    const authUser = await requireAuth(request)
    if (!authUser) {
      return unauthorizedResponse()
    }

    // Get user details
    const user = await getUserById(authUser.userId)
    if (!user) {
      return unauthorizedResponse()
    }

    return successResponse({
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      phone: user.phone,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    })
  } catch (error) {
    console.error('Get user error:', error)
    return unauthorizedResponse()
  }
}

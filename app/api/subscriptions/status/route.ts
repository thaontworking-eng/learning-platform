import { NextRequest } from 'next/server'
import { requireAuth } from '@/lib/auth-middleware'
import { errorResponse, successResponse } from '@/lib/api-response'

export async function GET(request: NextRequest) {
  try {
    // Verify auth
    const authUser = await requireAuth(request)
    if (!authUser) {
      return errorResponse('Unauthorized', 'UNAUTHORIZED', 401)
    }

    // TODO: Fetch user subscription from database
    // For now, return default free trial status
    const subscription = {
      planType: 'free_trial',
      status: 'active',
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      autoRenew: false,
      trialDaysRemaining: 30,
      features: [
        'Access to all languages',
        'All 4 skills (listening, speaking, reading, writing)',
        'Full content access',
        'Mock exams',
        'AI assessment (limited)',
        'Progress tracking',
      ],
    }

    return successResponse(subscription, 'Subscription status retrieved')
  } catch (error) {
    console.error('Subscription status error:', error)
    return errorResponse('Failed to get subscription status', 'STATUS_ERROR', 500)
  }
}

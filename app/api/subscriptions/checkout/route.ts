import { NextRequest } from 'next/server'
import { requireAuth } from '@/lib/auth-middleware'
import { errorResponse, successResponse } from '@/lib/api-response'
import { z } from 'zod'

const checkoutSchema = z.object({
  planType: z.enum(['free_trial', 'monthly_5', 'quarterly_12', 'semi_annual_20', 'annual_35']),
})

export async function POST(request: NextRequest) {
  try {
    // Verify auth
    const authUser = await requireAuth(request)
    if (!authUser) {
      return errorResponse('Unauthorized', 'UNAUTHORIZED', 401)
    }

    const body = await request.json()
    const validation = checkoutSchema.safeParse(body)

    if (!validation.success) {
      return errorResponse('Invalid plan type', 'INVALID_PLAN', 400)
    }

    const { planType } = validation.data

    // Subscription plans mapping
    const plans: Record<string, { name: string; price: number; stripePriceId?: string }> = {
      free_trial: {
        name: 'Free Trial',
        price: 0,
      },
      monthly_5: {
        name: 'Monthly',
        price: 500,
        stripePriceId: process.env.STRIPE_PRICE_MONTHLY,
      },
      quarterly_12: {
        name: 'Quarterly',
        price: 1200,
        stripePriceId: process.env.STRIPE_PRICE_QUARTERLY,
      },
      semi_annual_20: {
        name: 'Semi-Annual',
        price: 2000,
        stripePriceId: process.env.STRIPE_PRICE_SEMI_ANNUAL,
      },
      annual_35: {
        name: 'Annual',
        price: 3500,
        stripePriceId: process.env.STRIPE_PRICE_ANNUAL,
      },
    }

    const selectedPlan = plans[planType]
    if (!selectedPlan) {
      return errorResponse('Plan not found', 'PLAN_NOT_FOUND', 404)
    }

    // For free trial, return success without Stripe
    if (planType === 'free_trial') {
      return successResponse(
        {
          sessionId: null,
          url: `/dashboard?plan=free_trial`,
          message: 'Free trial activated successfully',
        },
        'Free trial checkout successful'
      )
    }

    // For paid plans, would create Stripe session here
    // For now, return a placeholder
    return successResponse(
      {
        sessionId: `cs_test_${planType}_${Date.now()}`,
        url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout?plan=${planType}`,
        message: 'Checkout session created (requires Stripe setup)',
      },
      'Checkout session created'
    )
  } catch (error) {
    console.error('Checkout error:', error)
    return errorResponse('Checkout failed', 'CHECKOUT_ERROR', 500)
  }
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'

interface Plan {
  id: string
  name: string
  price: number
  billingPeriod: string
  description: string
  features: string[]
  savings?: string
  popular?: boolean
  buttonText: string
  planType: 'free_trial' | 'monthly_5' | 'quarterly_12' | 'semi_annual_20' | 'annual_35'
}

const plans: Plan[] = [
  {
    id: 'free_trial',
    name: 'Free Trial',
    price: 0,
    billingPeriod: '30 days',
    description: 'Get started with full access to all features',
    features: [
      'All languages and levels',
      'All 4 skills',
      'Unit tests and mock exams',
      'AI assessment',
      'Progress tracking',
    ],
    popular: false,
    buttonText: 'Start Free Trial',
    planType: 'free_trial',
  },
  {
    id: 'monthly',
    name: 'Monthly',
    price: 5,
    billingPeriod: 'per month',
    description: 'Perfect for casual learners',
    features: [
      'Everything in Free Trial',
      'Unlimited access to all content',
      'Priority support',
      'Detailed progress reports',
      'Certificate of completion',
    ],
    popular: false,
    buttonText: 'Start Monthly',
    planType: 'monthly_5',
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    price: 12,
    billingPeriod: 'every 3 months',
    description: 'Best for committed learners',
    features: [
      'Everything in Monthly',
      'Save 20% vs monthly',
      'Advanced analytics',
      'Custom learning paths',
      'Access to beta features',
    ],
    savings: 'Save 20%',
    popular: true,
    buttonText: 'Start Quarterly',
    planType: 'quarterly_12',
  },
  {
    id: 'semi_annual',
    name: 'Semi-Annual',
    price: 20,
    billingPeriod: 'every 6 months',
    description: 'Great value for serious learners',
    features: [
      'Everything in Quarterly',
      'Save 33% vs monthly',
      '1-on-1 coaching (limited)',
      'Content download',
      'Offline learning mode',
    ],
    savings: 'Save 33%',
    popular: false,
    buttonText: 'Start Semi-Annual',
    planType: 'semi_annual_20',
  },
  {
    id: 'annual',
    name: 'Annual',
    price: 35,
    billingPeriod: 'per year',
    description: 'Maximum savings with yearly commitment',
    features: [
      'Everything in Semi-Annual',
      'Save 42% vs monthly',
      'Unlimited coaching',
      'Priority feature requests',
      'Lifetime access to purchased content',
    ],
    savings: 'Save 42%',
    popular: false,
    buttonText: 'Start Annual',
    planType: 'annual_35',
  },
]

export default function PricingPlans() {
  const { user, isAuthenticated } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const handleCheckout = async (planType: string) => {
    if (!isAuthenticated) {
      // Redirect to login
      window.location.href = '/auth/login?redirect=/pricing'
      return
    }

    setIsLoading(true)
    setSelectedPlan(planType)

    try {
      const response = await fetch('/api/subscriptions/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ planType }),
      })

      const data = await response.json()

      if (data.success) {
        if (data.data.url) {
          // For free trial or test mode
          if (planType === 'free_trial') {
            window.location.href = data.data.url
          } else {
            // In production, redirect to Stripe checkout
            // window.location.href = data.data.url
            alert(`Stripe checkout setup needed. Plan: ${planType}`)
          }
        }
      } else {
        alert('Failed to initiate checkout: ' + data.message)
      }
    } catch (error) {
      console.error('Checkout error:', error)
      alert('An error occurred during checkout')
    } finally {
      setIsLoading(false)
      setSelectedPlan(null)
    }
  }

  return (
    <div className="py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-foreground/70">
            Choose the plan that fits your learning goals
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 auto-rows-max">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-lg border-2 transition-all duration-300 hover:shadow-lg ${
                plan.popular
                  ? 'border-accent bg-card/50 md:col-span-1 lg:col-span-1'
                  : 'border-card-border bg-card/30'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Savings Badge */}
              {plan.savings && (
                <div className="mb-4 text-center">
                  <span className="bg-green-500/20 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-sm font-semibold">
                    {plan.savings}
                  </span>
                </div>
              )}

              <div className="p-6">
                {/* Plan Name */}
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mb-4">
                  <div className="text-4xl font-bold text-foreground">
                    ${plan.price}
                  </div>
                  <div className="text-sm text-foreground/60 mt-1">
                    {plan.billingPeriod}
                  </div>
                </div>

                {/* Description */}
                <p className="text-foreground/70 text-sm mb-6">
                  {plan.description}
                </p>

                {/* CTA Button */}
                <button
                  onClick={() => handleCheckout(plan.planType)}
                  disabled={isLoading && selectedPlan === plan.planType}
                  className={`w-full py-2 px-4 rounded-lg font-semibold transition-colors mb-6 ${
                    plan.popular
                      ? 'bg-accent text-white hover:bg-accent/90'
                      : 'bg-card border border-card-border text-foreground hover:bg-card/80'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isLoading && selectedPlan === plan.planType
                    ? 'Processing...'
                    : plan.buttonText}
                </button>

                {/* Features List */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wide">
                    Includes:
                  </p>
                  <ul className="space-y-2">
                    {plan.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start text-sm text-foreground/70"
                      >
                        <span className="text-accent mr-2 mt-0.5">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-16 bg-card/50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
            Frequently Asked Questions
          </h2>

          <div className="max-w-2xl mx-auto space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Can I change my plan anytime?
              </h3>
              <p className="text-foreground/70">
                Yes! You can upgrade or downgrade your plan at any time. Changes take effect
                immediately, and we'll prorate your billing accordingly.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Is there a free trial?
              </h3>
              <p className="text-foreground/70">
                Absolutely! You get 30 days of free access to all features. No credit card
                required to start.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                What if I'm not satisfied?
              </h3>
              <p className="text-foreground/70">
                We offer a 7-day money-back guarantee on all paid plans. If you're not
                happy, we'll refund you in full.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Do you offer student discounts?
              </h3>
              <p className="text-foreground/70">
                Yes! Students get 20% off all paid plans. Email us at{' '}
                <a href="mailto:support@example.com" className="text-accent hover:underline">
                  support@example.com
                </a>{' '}
                with proof of enrollment.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Can I cancel anytime?
              </h3>
              <p className="text-foreground/70">
                Yes! Cancel your subscription anytime without penalties. Your access continues
                until the end of your billing period.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Ready to start learning?
          </h2>
          <p className="text-foreground/70 mb-8">
            Choose your plan above or{' '}
            <Link href="/auth/signup" className="text-accent hover:underline font-semibold">
              create an account
            </Link>{' '}
            to get started
          </p>
        </div>
      </div>
    </div>
  )
}

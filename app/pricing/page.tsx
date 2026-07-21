import PricingPlans from '@/components/pricing/PricingPlans'

export const metadata = {
  title: 'Pricing - Language Learning Platform',
  description: 'Choose the perfect plan for your language learning journey',
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <PricingPlans />
    </div>
  )
}

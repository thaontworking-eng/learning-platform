import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
            Learn Languages the Smart Way
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Master English, Chinese, Spanish, German, Japanese, Korean, and Thai with AI-powered assessment and personalized feedback.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/auth/login"
              className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="px-8 py-3 bg-white hover:bg-gray-100 text-gray-900 font-semibold rounded-lg border border-gray-300 transition"
            >
              Get Started
            </Link>
            <Link
              href="/pricing"
              className="px-8 py-3 bg-transparent hover:bg-orange-400/20 text-gray-900 dark:text-white font-semibold rounded-lg border-2 border-white dark:border-gray-700 transition"
            >
              View Pricing
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'All 4 Skills',
                description: 'Master Listening, Speaking, Reading, and Writing',
              },
              {
                title: 'AI Assessment',
                description: 'Get detailed feedback on your speaking and writing',
              },
              {
                title: 'Free Trial',
                description: 'Try all features free for 30 days',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm"
              >
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

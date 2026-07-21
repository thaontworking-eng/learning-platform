import type { Metadata } from 'next'
import '@/styles/globals.css'
import '@/styles/theme.css'

export const metadata: Metadata = {
  title: 'Language Learning Platform',
  description: 'Learn languages with AI-powered assessment and personalized feedback',
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 'light'
                document.documentElement.setAttribute('data-theme', theme)
              } catch (e) {}
            `,
          }}
        />
        {children}
      </body>
    </html>
  )
}

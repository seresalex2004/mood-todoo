import './globals.css'
import type { Metadata } from 'next'
import { MoodProvider } from '@/lib/MoodContext'
import Header from '@/components/Header'

export const metadata: Metadata = {
  title: 'Hangulat alapú teendőlista',
  description: 'Személyre szabott felület hangulat szerint – Next.js + TypeScript + Tailwind',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu">
      <body className="text-gray-900 h-[100dvh] overflow-hidden">
        <MoodProvider>
          <Header />
          <main className="mx-auto max-w-5xl px-4 py-6 flex-1 overflow-y-auto">{children}</main>
                  </MoodProvider>
      </body>
    </html>
  )
}

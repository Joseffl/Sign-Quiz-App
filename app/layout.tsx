import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Sign Quiz App',
  description: 'Learn Sign Protocol the fun way!',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 text-white font-inter">
        <main className="flex flex-col flex-1 items-center justify-center px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  )
}

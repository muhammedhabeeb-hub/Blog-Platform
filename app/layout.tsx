import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'BlogPlatform',
  description: 'A platform for sharing ideas',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-slate-100">
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  )
}

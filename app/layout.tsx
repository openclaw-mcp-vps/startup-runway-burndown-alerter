import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Runway Alerter — Know Before You Run Out',
  description: 'Connect your bank accounts and expense tools to monitor cash runway. Get email and SMS alerts before your startup runs out of money.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5ba67ca0-6b37-42e4-918a-0cfe6d0ed2a0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

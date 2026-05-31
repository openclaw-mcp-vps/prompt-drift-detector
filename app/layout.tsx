import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Drift Detector — Alert When AI Prompts Degrade',
  description: 'Monitor AI prompt outputs for quality degradation, track performance metrics, and get alerted when prompts need updating. Built for AI product managers and developers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2c911095-4bb7-4299-9321-32c888dc60ca"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}

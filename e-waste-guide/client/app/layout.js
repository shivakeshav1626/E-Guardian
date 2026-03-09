import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'E-Waste Guide | Safe Electronic Disposal',
  description: 'AI-powered guide for safe electronic waste disposal and recycling. Find nearby recycling centers and get step-by-step disposal instructions.',
  keywords: 'e-waste, recycling, electronic waste, disposal, sustainability, environment',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}

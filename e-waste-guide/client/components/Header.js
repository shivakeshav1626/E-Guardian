'use client'

import { Recycle } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-eco-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-eco-600 rounded-lg flex items-center justify-center">
              <Recycle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">E-Waste Guide</h1>
              <p className="text-xs text-gray-500">Powered by AI</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#" className="text-gray-600 hover:text-eco-600 transition-colors">
              About
            </a>
            <a href="#" className="text-gray-600 hover:text-eco-600 transition-colors">
              Resources
            </a>
            <a href="#" className="text-gray-600 hover:text-eco-600 transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}

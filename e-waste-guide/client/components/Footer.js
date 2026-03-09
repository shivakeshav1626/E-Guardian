'use client'

import { Heart, Github, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-white border-t border-eco-200 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-gray-800 mb-3">About E-Waste Guide</h3>
            <p className="text-sm text-gray-600">
              AI-powered platform helping you safely dispose of electronic waste
              and protect our environment for future generations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-gray-800 mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-eco-600 transition-colors">Why E-Waste Matters</a>
              </li>
              <li>
                <a href="#" className="hover:text-eco-600 transition-colors">Disposal Guidelines</a>
              </li>
              <li>
                <a href="#" className="hover:text-eco-600 transition-colors">Find Recycling Centers</a>
              </li>
              <li>
                <a href="#" className="hover:text-eco-600 transition-colors">Privacy Policy</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-gray-800 mb-3">Get in Touch</h3>
            <div className="space-y-3">
              <a 
                href="mailto:info@ewasteguide.com"
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-eco-600 transition-colors"
              >
                <Mail className="w-4 h-4" />
                info@ewasteguide.com
              </a>
              <a 
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-eco-600 transition-colors"
              >
                <Github className="w-4 h-4" />
                View on GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            © {currentYear} E-Waste Guide. All rights reserved.
          </p>
          <p className="text-sm text-gray-600 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for our planet
          </p>
        </div>
      </div>
    </footer>
  )
}

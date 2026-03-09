'use client'

import { MapPin, Navigation, Star, Clock, Phone, ExternalLink } from 'lucide-react'

export default function RecyclingMap({ centers }) {
  if (!centers || centers.length === 0) {
    return null
  }

  const handleDirections = (center) => {
    // Generic search for recycling centers
    const searchQuery = encodeURIComponent(center.name)
    const url = `https://www.google.com/maps/search/?api=1&query=${searchQuery}`
    window.open(url, '_blank')
  }

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-4">
        <MapPin className="w-6 h-6 text-eco-600" />
        <h3 className="text-xl font-bold text-gray-800">E-Waste Recycling Options</h3>
      </div>

      {/* Generic Map Illustration */}
      <div className="mb-6 rounded-lg overflow-hidden border-2 border-eco-200 bg-gradient-to-br from-eco-50 to-blue-50">
        <div className="relative h-48 flex items-center justify-center">
          {/* SVG Map Illustration */}
          <svg className="w-full h-full" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
            {/* Background */}
            <rect width="400" height="200" fill="#f0fdf4"/>
            
            {/* Grid pattern */}
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#bbf7d0" strokeWidth="1"/>
            </pattern>
            <rect width="400" height="200" fill="url(#grid)" opacity="0.5"/>
            
            {/* Roads */}
            <path d="M 0 100 L 400 100" stroke="#86efac" strokeWidth="8" strokeLinecap="round"/>
            <path d="M 200 0 L 200 200" stroke="#86efac" strokeWidth="8" strokeLinecap="round"/>
            <path d="M 100 50 L 300 150" stroke="#86efac" strokeWidth="6" strokeLinecap="round"/>
            
            {/* Road markings */}
            <path d="M 0 100 L 400 100" stroke="white" strokeWidth="2" strokeDasharray="10,10"/>
            <path d="M 200 0 L 200 200" stroke="white" strokeWidth="2" strokeDasharray="10,10"/>
            
            {/* Location markers */}
            <g transform="translate(150, 70)">
              <circle r="8" fill="#10b981" stroke="white" strokeWidth="2"/>
              <path d="M 0 -16 C -8 -16 -12 -8 -12 0 C -12 8 0 16 0 16 C 0 16 12 8 12 0 C 12 -8 8 -16 0 -16 Z" 
                    fill="#059669" stroke="white" strokeWidth="1.5"/>
              <circle r="3" fill="white"/>
            </g>
            
            <g transform="translate(250, 120)">
              <circle r="8" fill="#10b981" stroke="white" strokeWidth="2"/>
              <path d="M 0 -16 C -8 -16 -12 -8 -12 0 C -12 8 0 16 0 16 C 0 16 12 8 12 0 C 12 -8 8 -16 0 -16 Z" 
                    fill="#059669" stroke="white" strokeWidth="1.5"/>
              <circle r="3" fill="white"/>
            </g>
            
            <g transform="translate(100, 140)">
              <circle r="8" fill="#10b981" stroke="white" strokeWidth="2"/>
              <path d="M 0 -16 C -8 -16 -12 -8 -12 0 C -12 8 0 16 0 16 C 0 16 12 8 12 0 C 12 -8 8 -16 0 -16 Z" 
                    fill="#059669" stroke="white" strokeWidth="1.5"/>
              <circle r="3" fill="white"/>
            </g>
            
            <g transform="translate(320, 60)">
              <circle r="8" fill="#10b981" stroke="white" strokeWidth="2"/>
              <path d="M 0 -16 C -8 -16 -12 -8 -12 0 C -12 8 0 16 0 16 C 0 16 12 8 12 0 C 12 -8 8 -16 0 -16 Z" 
                    fill="#059669" stroke="white" strokeWidth="1.5"/>
              <circle r="3" fill="white"/>
            </g>
            
            {/* Building icons */}
            <g transform="translate(150, 70)" opacity="0.3">
              <rect x="-6" y="20" width="12" height="15" fill="#047857" rx="1"/>
              <rect x="-4" y="22" width="2" height="2" fill="#d1fae5"/>
              <rect x="2" y="22" width="2" height="2" fill="#d1fae5"/>
              <rect x="-4" y="27" width="2" height="2" fill="#d1fae5"/>
              <rect x="2" y="27" width="2" height="2" fill="#d1fae5"/>
            </g>
            
            {/* Title */}
            <text x="200" y="20" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="bold" 
                  fill="#047857" textAnchor="middle">Recycling Centers Near You</text>
          </svg>
          
          {/* Overlay text */}
          <div className="absolute bottom-3 left-0 right-0 text-center">
            <p className="text-sm text-eco-700 font-medium bg-white/80 backdrop-blur-sm px-4 py-1 rounded-full inline-block">
              📍 Multiple locations available
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {centers.map((center, index) => (
          <div
            key={center.placeId || index}
            className="bg-gradient-to-r from-gray-50 to-eco-50 rounded-lg p-4 hover:shadow-md transition-all border border-gray-200 hover:border-eco-300"
          >
            {/* Center Name */}
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold text-gray-800 flex-1 flex items-center gap-2">
                <span className="text-eco-600 text-xl">♻️</span>
                {center.name}
              </h4>
              {center.rating && (
                <div className="flex items-center gap-1 text-sm bg-white px-2 py-1 rounded-full">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="font-medium">{center.rating}</span>
                </div>
              )}
            </div>

            {/* Address */}
            <p className="text-sm text-gray-600 mb-3 flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 text-eco-600 flex-shrink-0" />
              <span>{center.address}</span>
            </p>

            {/* Status and Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm">
                {center.isOpen !== null && (
                  <div className={`flex items-center gap-1 ${center.isOpen ? 'text-eco-700' : 'text-gray-500'}`}>
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">{center.isOpen ? 'Open now' : 'Closed'}</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleDirections(center)}
                className="flex items-center gap-2 bg-eco-600 hover:bg-eco-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors shadow-sm hover:shadow"
              >
                <ExternalLink className="w-4 h-4" />
                Find Location
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Important Tips */}
      <div className="mt-6 space-y-3">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 rounded-r-lg">
          <p className="text-sm text-blue-900">
            <strong className="flex items-center gap-2 mb-1">
              <Phone className="w-4 h-4" />
              Pro Tip:
            </strong>
            Call ahead to confirm they accept your specific device type and check their operating hours.
          </p>
        </div>
        
        <div className="p-4 bg-gradient-to-r from-eco-50 to-green-50 border-l-4 border-eco-600 rounded-r-lg">
          <p className="text-sm text-eco-900">
            <strong className="flex items-center gap-2 mb-1">
              <MapPin className="w-4 h-4" />
              Find More Locations:
            </strong>
            Search "e-waste recycling near me" or visit your local municipality website for additional options and collection events.
          </p>
        </div>
      </div>
    </div>
  )
}

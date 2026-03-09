'use client'

import { Leaf, Droplets, Sparkles } from 'lucide-react'

export default function ImpactCard({ impact }) {
  const { CO2_saved_kg, materials_recovered, impact_message } = impact

  return (
    <div className="card bg-gradient-to-br from-eco-50 to-eco-100 border-2 border-eco-300">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-eco-600 rounded-full flex items-center justify-center">
          <Leaf className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl font-bold text-eco-900">Environmental Impact</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        {/* CO2 Savings */}
        <div className="bg-white rounded-lg p-4 border border-eco-200">
          <div className="flex items-center gap-2 mb-2">
            <Droplets className="w-5 h-5 text-eco-600" />
            <span className="text-sm font-medium text-gray-600">CO₂ Reduction</span>
          </div>
          <p className="text-3xl font-bold text-eco-700">
            {CO2_saved_kg}
            <span className="text-lg ml-1">kg</span>
          </p>
        </div>

        {/* Materials Recovered */}
        <div className="bg-white rounded-lg p-4 border border-eco-200">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-eco-600" />
            <span className="text-sm font-medium text-gray-600">Materials Recovered</span>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {materials_recovered && materials_recovered.map((material, index) => (
              <span
                key={index}
                className="inline-block px-2 py-1 bg-eco-100 text-eco-800 rounded text-xs font-medium"
              >
                {material}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Impact Message */}
      {impact_message && (
        <div className="bg-white/60 rounded-lg p-4 border border-eco-200">
          <p className="text-eco-800 font-medium">
            💚 {impact_message}
          </p>
        </div>
      )}
    </div>
  )
}

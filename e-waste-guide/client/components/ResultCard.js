'use client'

import HazardBadge from './HazardBadge'
import ImpactCard from './ImpactCard'
import RecyclingMap from './RecyclingMap'
import { AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react'

export default function ResultCard({ result, onReset }) {
  const { deviceType, riskLevel, hazards, disposalSteps, environmentalImpact, recyclingCenters } = result

  return (
    <div className="space-y-6">
      {/* Header with Reset Button */}
      <div className="card">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Analysis Results</h2>
            <p className="text-lg text-gray-600">{deviceType}</p>
          </div>
          <button
            onClick={onReset}
            className="text-gray-500 hover:text-eco-600 transition-colors p-2 rounded-lg hover:bg-eco-50"
            title="Analyze another device"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>

        {/* Risk Level */}
        <div className="mb-6">
          <HazardBadge riskLevel={riskLevel} />
        </div>

        {/* Hazards */}
        {hazards && hazards.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-semibold text-amber-900 mb-2">Identified Hazards</h3>
                <ul className="space-y-1">
                  {hazards.map((hazard, index) => (
                    <li key={index} className="text-sm text-amber-800">
                      • {hazard}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Disposal Steps */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <CheckCircle className="w-6 h-6 text-eco-600" />
          Disposal Instructions
        </h3>
        <ol className="space-y-3">
          {disposalSteps.map((step, index) => (
            <li key={index} className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 bg-eco-100 text-eco-700 rounded-full flex items-center justify-center font-semibold text-sm">
                {index + 1}
              </span>
              <span className="text-gray-700 pt-1">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Environmental Impact */}
      {environmentalImpact && (
        <ImpactCard impact={environmentalImpact} />
      )}

      {/* Recycling Centers Map */}
      {recyclingCenters && recyclingCenters.length > 0 && (
        <RecyclingMap centers={recyclingCenters} />
      )}
    </div>
  )
}

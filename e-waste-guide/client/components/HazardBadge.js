'use client'

import { AlertTriangle, AlertCircle, Info } from 'lucide-react'

export default function HazardBadge({ riskLevel }) {
  const configs = {
    Low: {
      bg: 'bg-eco-100',
      text: 'text-eco-800',
      border: 'border-eco-300',
      icon: Info,
      label: 'Low Risk'
    },
    Medium: {
      bg: 'bg-warning-100',
      text: 'text-warning-800',
      border: 'border-warning-300',
      icon: AlertCircle,
      label: 'Medium Risk'
    },
    High: {
      bg: 'bg-danger-100',
      text: 'text-danger-800',
      border: 'border-danger-300',
      icon: AlertTriangle,
      label: 'High Risk'
    }
  }

  const config = configs[riskLevel] || configs.Medium
  const Icon = config.icon

  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border-2 ${config.bg} ${config.text} ${config.border}`}>
      <Icon className="w-5 h-5" />
      <span className="font-semibold">{config.label}</span>
    </div>
  )
}

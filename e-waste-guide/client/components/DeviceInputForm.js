'use client'

import { useState, useEffect } from 'react'
import { Smartphone, MapPin } from 'lucide-react'
import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

export default function DeviceInputForm({ onAnalysisComplete, onAnalysisStart, isLoading }) {
  const [deviceDescription, setDeviceDescription] = useState('')
  const [useLocation, setUseLocation] = useState(false)
  const [location, setLocation] = useState(null)
  const [error, setError] = useState('')
  const [locationLoading, setLocationLoading] = useState(false)

  // Get user's location
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser')
      return
    }

    setLocationLoading(true)
    setError('')

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        })
        setUseLocation(true)
        setLocationLoading(false)
      },
      (err) => {
        setError('Unable to retrieve your location')
        setLocationLoading(false)
        console.error(err)
      }
    )
  }

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (deviceDescription.trim().length < 3) {
      setError('Please provide a device description (at least 3 characters)')
      return
    }

    setError('')
    onAnalysisStart()

    try {
      const response = await axios.post(`${API_URL}/api/device/analyze`, {
        deviceDescription: deviceDescription.trim(),
        location: useLocation ? location : null
      })

      if (response.data.success) {
        onAnalysisComplete(response.data.data)
      } else {
        setError('Analysis failed. Please try again.')
      }
    } catch (err) {
      console.error('Analysis error:', err)
      setError(err.response?.data?.message || 'Failed to analyze device. Please check your connection.')
    }
  }

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <Smartphone className="w-8 h-8 text-eco-600" />
        <h2 className="text-2xl font-bold text-gray-800">Device Information</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Device Description */}
        <div>
          <label htmlFor="device" className="block text-sm font-medium text-gray-700 mb-2">
            Describe your device
          </label>
          <textarea
            id="device"
            rows={4}
            className="input-field resize-none"
            placeholder="e.g., Old laptop with swollen battery, broken smartphone, CRT monitor..."
            value={deviceDescription}
            onChange={(e) => setDeviceDescription(e.target.value)}
            disabled={isLoading}
            maxLength={500}
          />
          <p className="text-xs text-gray-500 mt-1">
            {deviceDescription.length}/500 characters
          </p>
        </div>

        {/* Location Toggle */}
        <div className="bg-eco-50 p-4 rounded-lg">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="location"
              checked={useLocation}
              onChange={(e) => setUseLocation(e.target.checked)}
              disabled={isLoading}
              className="mt-1"
            />
            <div className="flex-1">
              <label htmlFor="location" className="font-medium text-gray-700 cursor-pointer">
                Find nearby recycling centers
              </label>
              <p className="text-sm text-gray-600 mt-1">
                Allow location access to discover certified e-waste recycling facilities near you
              </p>
              
              {useLocation && !location && (
                <button
                  type="button"
                  onClick={handleGetLocation}
                  disabled={locationLoading || isLoading}
                  className="mt-3 flex items-center gap-2 text-eco-600 hover:text-eco-700 font-medium text-sm"
                >
                  <MapPin className="w-4 h-4" />
                  {locationLoading ? 'Getting location...' : 'Get my location'}
                </button>
              )}
              
              {location && (
                <div className="mt-2 text-sm text-eco-700 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Location enabled ✓
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || deviceDescription.trim().length < 3}
          className="btn-primary w-full"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
              Analyzing...
            </span>
          ) : (
            'Analyze Device'
          )}
        </button>
      </form>

      {/* Tips */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">💡 Tips for better results:</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Mention the device type (laptop, phone, monitor, etc.)</li>
          <li>• Include condition details (broken, swollen battery, cracked screen)</li>
          <li>• Note any special features (old CRT, contains mercury)</li>
        </ul>
      </div>
    </div>
  )
}

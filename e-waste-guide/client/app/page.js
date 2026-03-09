'use client'

import { useState } from 'react'
import DeviceInputForm from '@/components/DeviceInputForm'
import ResultCard from '@/components/ResultCard'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleAnalysisComplete = (result) => {
    setAnalysisResult(result)
    setIsLoading(false)
  }

  const handleAnalysisStart = () => {
    setIsLoading(true)
    setAnalysisResult(null)
  }

  const handleReset = () => {
    setAnalysisResult(null)
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4 text-gradient">
            E-Waste Disposal Guide
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get AI-powered guidance for safe electronic waste disposal. 
            Protect the environment and find nearby recycling centers.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Input Form */}
          <div className="animate-slide-up">
            <DeviceInputForm 
              onAnalysisComplete={handleAnalysisComplete}
              onAnalysisStart={handleAnalysisStart}
              isLoading={isLoading}
            />
          </div>

          {/* Results */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {isLoading && (
              <div className="card text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-eco-600 border-t-transparent mb-4"></div>
                <p className="text-gray-600">Analyzing device...</p>
              </div>
            )}

            {analysisResult && !isLoading && (
              <ResultCard 
                result={analysisResult} 
                onReset={handleReset}
              />
            )}

            {!isLoading && !analysisResult && (
              <div className="card text-center py-12 bg-eco-50 border-2 border-dashed border-eco-300">
                <div className="text-6xl mb-4">🌱</div>
                <p className="text-gray-600 text-lg">
                  Enter your device details to get started
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <div className="card card-hover text-center">
            <div className="text-4xl mb-3">♻️</div>
            <h3 className="text-lg font-semibold mb-2 text-eco-700">Safe Disposal</h3>
            <p className="text-gray-600 text-sm">
              Get step-by-step instructions for safe e-waste disposal
            </p>
          </div>
          
          <div className="card card-hover text-center">
            <div className="text-4xl mb-3">🗺️</div>
            <h3 className="text-lg font-semibold mb-2 text-eco-700">Find Centers</h3>
            <p className="text-gray-600 text-sm">
              Locate nearby certified recycling facilities
            </p>
          </div>
          
          <div className="card card-hover text-center">
            <div className="text-4xl mb-3">🌍</div>
            <h3 className="text-lg font-semibold mb-2 text-eco-700">Save Planet</h3>
            <p className="text-gray-600 text-sm">
              Reduce CO2 emissions and recover valuable materials
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

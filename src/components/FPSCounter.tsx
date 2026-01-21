import React, { useEffect, useState, useRef } from 'react'

const FPSCounter: React.FC = () => {
  const [fps, setFps] = useState(60)
  const frameTimestamps = useRef<number[]>([])
  const rafIdRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    const measureFPS = (timestamp: number) => {
      frameTimestamps.current.push(timestamp)
      
      // Keep only last second of timestamps
      const oneSecondAgo = timestamp - 1000
      frameTimestamps.current = frameTimestamps.current.filter(
        (t) => t > oneSecondAgo
      )
      
      // Update FPS every 500ms
      if (frameTimestamps.current.length > 0) {
        const currentFPS = frameTimestamps.current.length
        setFps(currentFPS)
      }
      
      rafIdRef.current = requestAnimationFrame(measureFPS)
    }
    
    rafIdRef.current = requestAnimationFrame(measureFPS)
    
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current)
      }
    }
  }, [])

  const fpsColor = fps >= 55 ? 'text-green-600' : fps >= 30 ? 'text-yellow-600' : 'text-red-600'

  return (
    <div className="fixed top-24 right-6 bg-gradient-to-br from-gray-900 to-black text-white px-5 py-3 rounded-2xl font-mono text-sm z-50 backdrop-blur-xl shadow-2xl border border-gray-700">
      <div className="flex items-center gap-3">
        <span className="text-gray-400 font-semibold">FPS:</span>
        <span className={`font-bold text-lg ${fpsColor}`}>{fps}</span>
        <span className={`w-3 h-3 rounded-full ${fps >= 55 ? 'bg-green-500 shadow-lg shadow-green-500/50' : fps >= 30 ? 'bg-yellow-500 shadow-lg shadow-yellow-500/50' : 'bg-red-500 shadow-lg shadow-red-500/50'} animate-pulse`}></span>
      </div>
    </div>
  )
}

export default FPSCounter


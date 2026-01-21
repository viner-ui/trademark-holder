import React from 'react'
import ChatWindow from './components/ChatWindow'
import ControlPanel from './components/ControlPanel'
import FPSCounter from './components/FPSCounter'

const App: React.FC = () => {
  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900">
      {/* FPS Counter */}
      <FPSCounter />

      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 px-6 py-5 shadow-xl">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
              <span className="text-2xl">⚡</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Высокопроизводительный AI Чат
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                Потоковая генерация • Виртуализация • 60 FPS • История 5MB+
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Window */}
      <ChatWindow />

      {/* Control Panel */}
      <ControlPanel />
    </div>
  )
}

export default App


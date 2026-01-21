import React, { useRef } from 'react'
import { useChatStore } from '../store/chatStore'
import { TextStreamGenerator } from '../utils/textGenerator'
import { generateMockMessages } from '../utils/mockData'

const ControlPanel: React.FC = () => {
  const { addMessage, appendToLastMessage, isGenerating, setGenerating, stopGenerating, clearMessages } = useChatStore()
  const generatorRef = useRef<TextStreamGenerator | null>(null)
  const [testInput, setTestInput] = React.useState('')

  const handleGenerate = () => {
    addMessage({
      id: Date.now().toString(),
      role: 'assistant',
      content: '',
      isStreaming: true,
    })

    setGenerating(true)

    generatorRef.current = new TextStreamGenerator(
      (chunk) => {
        appendToLastMessage(chunk)
      },
      () => {
        setGenerating(false)
        stopGenerating()
      },
      10000
    )

    generatorRef.current.start()
  }

  const handleStop = () => {
    if (generatorRef.current) {
      generatorRef.current.stop()
    }
    stopGenerating()
  }

  const handleAddUserMessage = () => {
    addMessage({
      id: Date.now().toString(),
      role: 'user',
      content: 'Hello! This is a test message from the user.',
    })
  }

  const handleLoadMockData = () => {
    const mockMessages = generateMockMessages(100)
    mockMessages.forEach((msg) => addMessage(msg))
  }

  const messages = useChatStore((state) => state.messages)
  const totalSize = new Blob([JSON.stringify(messages)]).size
  const sizeMB = (totalSize / (1024 * 1024)).toFixed(2)

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-4">
          <input
            type="text"
            value={testInput}
            onChange={(e) => setTestInput(e.target.value)}
            placeholder="Печатайте здесь во время генерации для проверки отзывчивости..."
            className="w-full px-5 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-2xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm hover:shadow-md"
            disabled={false}
          />
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 flex items-center gap-1">
            <span>💡</span>
            <span>Попробуйте печатать во время стриминга - должно быть плавно!</span>
          </p>
        </div>

        <div className="mb-4 flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-500 dark:text-gray-400">📨 Сообщений:</span>
            <span className="font-bold text-blue-600 dark:text-blue-400">{messages.length}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-500 dark:text-gray-400">💾 Размер:</span>
            <span className="font-bold text-indigo-600 dark:text-indigo-400">{sizeMB} MB</span>
          </div>
          {isGenerating && (
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-3 py-1.5 rounded-full">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="font-semibold">Генерирую...</span>
            </div>
          )}
        </div>

        <div className="flex gap-3 flex-wrap">
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`flex-1 min-w-[200px] py-4 px-8 rounded-2xl font-bold text-lg transition-all transform ${
              isGenerating
                ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed scale-95'
                : 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-xl hover:shadow-2xl hover:scale-105 hover:shadow-blue-500/50'
            }`}
          >
            {isGenerating ? '⏳ Генерирую...' : '🚀 Генерировать (10k слов)'}
          </button>

          {isGenerating && (
            <button
              onClick={handleStop}
              className="px-8 py-4 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white rounded-2xl font-bold text-lg transition-all shadow-xl hover:shadow-2xl hover:scale-105 hover:shadow-red-500/50"
            >
              ⏹️ Остановить
            </button>
          )}

          <button
            onClick={handleAddUserMessage}
            disabled={isGenerating}
            className={`px-6 py-4 rounded-2xl font-bold transition-all transform ${
              isGenerating
                ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl hover:scale-105'
            }`}
          >
            ➕ Добавить
          </button>

          <button
            onClick={handleLoadMockData}
            disabled={isGenerating}
            className={`px-6 py-4 rounded-2xl font-bold transition-all transform ${
              isGenerating
                ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700 text-white shadow-lg hover:shadow-xl hover:scale-105'
            }`}
          >
            📦 100 сообщ.
          </button>

          {messages.length > 0 && !isGenerating && (
            <button
              onClick={clearMessages}
              className="px-6 py-4 bg-gradient-to-r from-gray-500 to-slate-600 hover:from-gray-600 hover:to-slate-700 text-white rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              🗑️ Очистить
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ControlPanel


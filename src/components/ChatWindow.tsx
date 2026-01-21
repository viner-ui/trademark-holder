import React, { useRef, useEffect, useState } from 'react'
import { Virtuoso, type VirtuosoHandle } from 'react-virtuoso'
import { useChatStore } from '../store/chatStore'
import MessageItem from './MessageItem'

const ChatWindow: React.FC = () => {
  const messages = useChatStore((state) => state.messages)
  const isGenerating = useChatStore((state) => state.isGenerating)
  const virtuosoRef = useRef<VirtuosoHandle>(null)
  const [autoScroll, setAutoScroll] = useState(true)
  const lastMessageCountRef = useRef(0)

  useEffect(() => {
    if (!autoScroll || messages.length === 0) return
    
    const messagesChanged = messages.length !== lastMessageCountRef.current
    
    if (messagesChanged) {
      virtuosoRef.current?.scrollToIndex({
        index: messages.length - 1,
        behavior: 'auto',
        align: 'end',
      })
      lastMessageCountRef.current = messages.length
    }
  }, [messages.length, autoScroll])

  // Detect user scroll to disable auto-scroll
  const handleUserScroll = (isAtBottom: boolean) => {
    setAutoScroll(isAtBottom)
  }

  return (
    <div className="flex-1 relative overflow-hidden">
      <Virtuoso
        ref={virtuosoRef}
        data={messages}
        itemContent={(_index, message) => (
          <MessageItem key={message.id} message={message} />
        )}
        followOutput={isGenerating && autoScroll ? "auto" : false}
        atBottomStateChange={handleUserScroll}
        className="h-full"
        increaseViewportBy={400}
        overscan={200}
        components={{
          EmptyPlaceholder: () => (
            <div className="flex items-center justify-center h-full text-gray-500">
              <div className="text-center p-8 rounded-3xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
                <div className="text-6xl mb-4 animate-bounce">💬</div>
                <p className="text-xl font-semibold mb-2 text-gray-700 dark:text-gray-300">Пока нет сообщений</p>
                <p className="text-sm text-gray-500">Нажмите "Генерировать" чтобы начать</p>
              </div>
            </div>
          ),
        }}
      />
      
      {/* Auto-scroll indicator */}
      {!autoScroll && (
        <button
          onClick={() => {
            setAutoScroll(true)
            virtuosoRef.current?.scrollToIndex({
              index: messages.length - 1,
              behavior: 'smooth',
              align: 'end',
            })
          }}
          className="absolute bottom-6 right-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-full shadow-2xl hover:shadow-blue-500/50 hover:scale-105 transition-all flex items-center gap-2 font-semibold"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
          Вниз
        </button>
      )}
    </div>
  )
}

export default ChatWindow


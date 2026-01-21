import React, { memo } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { Message } from '../store/chatStore'

interface MessageItemProps {
  message: Message
}

const MessageItem: React.FC<MessageItemProps> = memo(({ message }) => {
  const isUser = message.role === 'user'
  const showMarkdown = !message.isStreaming

  return (
    <div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 px-4 animate-in fade-in slide-in-from-bottom-2 duration-300`}
    >
      <div
        className={`max-w-[80%] rounded-2xl px-5 py-4 shadow-lg ${
          isUser
            ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white'
            : 'bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-gray-100 backdrop-blur-sm border border-gray-200 dark:border-gray-700'
        }`}
      >
        <div className="text-xs font-bold mb-2 opacity-70 uppercase tracking-wider">
          {isUser ? '👤 Вы' : '🤖 AI Ассистент'}
        </div>
        <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap break-words">
          {showMarkdown ? (
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code(props) {
                  const { children, className, ...rest } = props
                  const inline = !className?.includes('language-')
                  return inline ? (
                    <code
                      className="bg-gray-200 dark:bg-gray-700 px-1 py-0.5 rounded text-sm font-mono"
                      {...rest}
                    >
                      {children}
                    </code>
                  ) : (
                    <code
                      className={`block bg-gray-900 text-gray-100 p-3 rounded-lg overflow-x-auto font-mono text-sm ${className || ''}`}
                      {...rest}
                    >
                      {children}
                    </code>
                )
              },
              pre(props) {
                  return <pre className="my-2">{props.children}</pre>
                },
              }}
            >
              {message.content}
            </ReactMarkdown>
          ) : (
            <div className="text-sm">{message.content}</div>
          )}
        </div>
        {message.isStreaming && (
          <div className="mt-3 flex items-center gap-2">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-current rounded-full animate-pulse" />
              <div className="w-2 h-2 bg-current rounded-full animate-pulse delay-75" />
              <div className="w-2 h-2 bg-current rounded-full animate-pulse delay-150" />
            </div>
            <span className="text-xs opacity-70">генерирую...</span>
          </div>
        )}
      </div>
    </div>
  )
}, (prevProps, nextProps) => {
  return (
    prevProps.message.content === nextProps.message.content &&
    prevProps.message.isStreaming === nextProps.message.isStreaming
  )
})

MessageItem.displayName = 'MessageItem'

export default MessageItem


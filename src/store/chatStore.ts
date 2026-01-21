import { create } from 'zustand'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  isStreaming?: boolean
}

interface ChatState {
  messages: Message[]
  isGenerating: boolean
  addMessage: (message: Message) => void
  updateMessage: (id: string, content: string) => void
  setGenerating: (isGenerating: boolean) => void
  stopGenerating: () => void
  appendToLastMessage: (chunk: string) => void
  clearMessages: () => void
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  isGenerating: false,
  
  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),
  
  updateMessage: (id, content) =>
    set((state) => ({
      messages: state.messages.map((msg) =>
        msg.id === id ? { ...msg, content } : msg
      ),
    })),
  
  setGenerating: (isGenerating) => set({ isGenerating }),
  
  stopGenerating: () =>
    set((state) => ({
      isGenerating: false,
      messages: state.messages.map((msg) => ({ ...msg, isStreaming: false })),
    })),
  
  appendToLastMessage: (chunk) =>
    set((state) => {
      const messages = [...state.messages]
      const lastMessage = messages[messages.length - 1]
      
      if (lastMessage && lastMessage.role === 'assistant') {
        messages[messages.length - 1] = {
          ...lastMessage,
          content: lastMessage.content + chunk,
          isStreaming: true,
        }
      }
      
      return { messages }
    }),
  
  clearMessages: () => set({ messages: [] }),
}))


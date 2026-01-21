import type { Message } from '../store/chatStore'

export const generateMockMessages = (count: number = 100): Message[] => {
  const messages: Message[] = []
  
  const loremText = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.`
  
  const longText = Array(100).fill(loremText).join(' ')
  
  const codeExample = `\`\`\`typescript
interface User {
  id: string
  name: string
  email: string
  createdAt: Date
}

async function fetchUsers(): Promise<User[]> {
  const response = await fetch('/api/users')
  if (!response.ok) {
    throw new Error('Failed to fetch users')
  }
  return response.json()
}

// Usage
const users = await fetchUsers()
console.log(users)
\`\`\`

This is a **bold statement** and this is \`inline code\`.`

  for (let i = 0; i < count; i++) {
    const role = i % 2 === 0 ? 'user' : 'assistant'
    let content: string
    if (i % 10 === 0) {
      content = codeExample
    } else if (i % 5 === 0) {
      content = longText
    } else {
      content = loremText
    }
    
    messages.push({
      id: `mock-${i}`,
      role,
      content,
      isStreaming: false,
    })
  }
  
  return messages
}


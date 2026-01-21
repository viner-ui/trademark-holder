const loremWords = [
  'Lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
  'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
  'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
  'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint',
  'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia',
  'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'
]

const codeSnippets = [
  '\n\n```typescript\nfunction fibonacci(n: number): number {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}\n```\n\n',
  '\n\n```javascript\nconst debounce = (fn, delay) => {\n  let timeoutId;\n  return (...args) => {\n    clearTimeout(timeoutId);\n    timeoutId = setTimeout(() => fn(...args), delay);\n  };\n};\n```\n\n',
  '\n\n```python\ndef quicksort(arr):\n    if len(arr) <= 1:\n        return arr\n    pivot = arr[len(arr) // 2]\n    left = [x for x in arr if x < pivot]\n    middle = [x for x in arr if x == pivot]\n    right = [x for x in arr if x > pivot]\n    return quicksort(left) + middle + quicksort(right)\n```\n\n',
]

export class TextStreamGenerator {
  private intervalId: number | null = null
  private wordCount = 0
  private targetWords = 10000
  private onChunk: (chunk: string) => void
  private onComplete: () => void
  private stopped = false

  constructor(
    onChunk: (chunk: string) => void,
    onComplete: () => void,
    targetWords = 10000
  ) {
    this.onChunk = onChunk
    this.onComplete = onComplete
    this.targetWords = targetWords
  }

  start() {
    this.stopped = false
    this.wordCount = 0

    this.intervalId = window.setInterval(() => {
      if (this.stopped || this.wordCount >= this.targetWords) {
        this.stop()
        return
      }

      const chunkSize = Math.floor(Math.random() * 5) + 8
      let chunk = ''

      for (let i = 0; i < chunkSize && this.wordCount < this.targetWords; i++) {
        if (this.wordCount % 200 === 0 && this.wordCount > 0) {
          chunk += codeSnippets[Math.floor(Math.random() * codeSnippets.length)]
        }

        const word = loremWords[Math.floor(Math.random() * loremWords.length)]
        
        if (Math.random() > 0.95) {
          chunk += `**${word}** `
        } else if (Math.random() > 0.97) {
          chunk += `\`${word}\` `
        } else {
          chunk += word + ' '
        }

        if (Math.random() > 0.9) {
          chunk += '. '
        }
        if (this.wordCount % 50 === 0 && this.wordCount > 0) {
          chunk += '\n\n'
        }

        this.wordCount++
      }

      this.onChunk(chunk)
    }, 15)
  }

  stop() {
    this.stopped = true
    if (this.intervalId !== null) {
      clearInterval(this.intervalId)
      this.intervalId = null
    }
    this.onComplete()
  }
}


type Task = () => void

class RAFScheduler {
  private tasks: Task[] = []
  private rafId: number | null = null
  private isProcessing = false

  schedule(task: Task) {
    this.tasks.push(task)
    
    if (!this.isProcessing) {
      this.isProcessing = true
      this.rafId = requestAnimationFrame(() => this.processTasks())
    }
  }

  private processTasks() {
    const tasksToProcess = [...this.tasks]
    this.tasks = []
    
    tasksToProcess.forEach(task => task())
    
    this.isProcessing = false
    this.rafId = null
    
    if (this.tasks.length > 0) {
      this.isProcessing = true
      this.rafId = requestAnimationFrame(() => this.processTasks())
    }
  }

  clear() {
    this.tasks = []
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId)
      this.rafId = null
    }
    this.isProcessing = false
  }
}

export const rafScheduler = new RAFScheduler()


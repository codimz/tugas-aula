// ===== Type alias + union type =====
export type TaskStatus = 'belum' | 'selesai'
export type Priority = 'rendah' | 'sedang' | 'tinggi'
export type FilterValue = 'semua' | TaskStatus

// ===== Interface =====
export interface Task {
  id: number            // primitive: number
  title: string         // primitive: string
  course: string
  deadline: string      // format YYYY-MM-DD
  priority: Priority
  status: TaskStatus
  done: boolean         // primitive: boolean
}

// Data yang dikirim dari form (belum punya id/status)
export interface TaskInput {
  title: string
  course: string
  deadline: string
  priority: Priority
}

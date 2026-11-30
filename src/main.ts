import './style.css'
import type { Task, TaskInput, TaskStatus, FilterValue, Priority } from './types'
import { loadFromStorage, saveToStorage, findById } from './storage'

const STORAGE_KEY = 'tugas-kuliah-v1'

// Environment variables (non-rahasia) dari file .env
const APP_NAME: string = import.meta.env.VITE_APP_NAME ?? 'Daftar Tugas Kuliah'
const APP_VERSION: string = import.meta.env.VITE_APP_VERSION ?? '0.0.0'
const APP_AUTHOR: string = import.meta.env.VITE_APP_AUTHOR ?? ''

document.title = APP_NAME

// ===== State =====
const seed: Task[] = [
  { id: 1, title: 'Tugas Pertemuan 6: Git, npm, TypeScript, Vite', course: 'Pengembangan Aplikasi Web', deadline: '', priority: 'tinggi', status: 'belum', done: false },
]
let tasks: Task[] = loadFromStorage<Task[]>(STORAGE_KEY, seed)
let filter: FilterValue = 'semua'
let editingId: number | null = null

const priorityLabel: Record<Priority, string> = { rendah: 'Rendah', sedang: 'Sedang', tinggi: 'Tinggi' }
const statusLabel: Record<TaskStatus, string> = { belum: 'Belum Selesai', selesai: 'Selesai' }

// ===== Helpers =====
function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
}

function formatDate(iso: string): string {
  if (!iso) return 'Tanpa deadline'
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

function persist(): void {
  saveToStorage<Task[]>(STORAGE_KEY, tasks)
}

// ===== CRUD =====
function addTask(input: TaskInput): void {
  const nextId = tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1
  tasks.push({ id: nextId, ...input, status: 'belum', done: false })
  persist()
}

function updateTask(id: number, input: TaskInput): void {
  const task = findById<Task>(tasks, id)
  if (task) Object.assign(task, input)
  persist()
}

function deleteTask(id: number): void {
  tasks = tasks.filter((t) => t.id !== id)
  persist()
}

function toggleTask(id: number): void {
  const task = findById<Task>(tasks, id)
  if (!task) return
  task.done = !task.done
  task.status = task.done ? 'selesai' : 'belum'
  persist()
}

// ===== Render =====
const app = document.querySelector<HTMLDivElement>('#app')!

function render(): void {
  const visible = tasks.filter((t) => filter === 'semua' || t.status === filter)
  const total = tasks.length
  const finished = tasks.filter((t) => t.done).length
  const editing = editingId !== null ? findById<Task>(tasks, editingId) : undefined

  app.innerHTML = `
    <header class="top">
      <p class="prompt">${escapeHtml(APP_AUTHOR || 'mahasiswa')}@tugas:~$</p>
      <h1>${escapeHtml(APP_NAME)}</h1>
      <p class="stats"><strong>${finished}</strong> dari <strong>${total}</strong> tugas selesai</p>
    </header>

    <main class="layout">
      <section class="panel" aria-labelledby="form-title">
        <h2 id="form-title">${editing ? 'Edit tugas' : 'Tambah tugas'}</h2>
        <form id="task-form" autocomplete="off">
          <label>Judul tugas
            <input name="title" required maxlength="100" value="${escapeHtml(editing?.title ?? '')}" />
          </label>
          <label>Mata kuliah
            <input name="course" required maxlength="60" value="${escapeHtml(editing?.course ?? '')}" />
          </label>
          <div class="row">
            <label>Deadline
              <input type="date" name="deadline" value="${editing?.deadline ?? ''}" />
            </label>
            <label>Prioritas
              <select name="priority">
                ${(['rendah', 'sedang', 'tinggi'] as Priority[])
                  .map((p) => `<option value="${p}" ${(editing?.priority ?? 'sedang') === p ? 'selected' : ''}>${priorityLabel[p]}</option>`)
                  .join('')}
              </select>
            </label>
          </div>
          <div class="actions">
            <button type="submit" class="btn primary">${editing ? 'Simpan perubahan' : 'Tambah tugas'}</button>
            ${editing ? '<button type="button" class="btn" id="cancel-edit">Batal</button>' : ''}
          </div>
        </form>
      </section>

      <section class="panel" aria-labelledby="list-title">
        <div class="list-head">
          <h2 id="list-title">Daftar tugas</h2>
          <div class="filters" role="group" aria-label="Filter status">
            ${(['semua', 'belum', 'selesai'] as FilterValue[])
              .map((f) => `<button class="chip ${filter === f ? 'active' : ''}" data-filter="${f}">${f === 'semua' ? 'Semua' : statusLabel[f]}</button>`)
              .join('')}
          </div>
        </div>
        ${
          visible.length === 0
            ? `<p class="empty">Belum ada tugas di sini. Tambahkan lewat formulir.</p>`
            : `<ul class="tasks">${visible.map(taskItem).join('')}</ul>`
        }
      </section>
    </main>

    <footer class="foot">v${escapeHtml(APP_VERSION)} · dibuat dengan TypeScript + Vite</footer>
  `
}

function taskItem(t: Task): string {
  return `
    <li class="task ${t.done ? 'is-done' : ''}" data-id="${t.id}">
      <input type="checkbox" class="check" aria-label="Tandai selesai" ${t.done ? 'checked' : ''} data-action="toggle" />
      <div class="task-body">
        <p class="task-title">${escapeHtml(t.title)}</p>
        <p class="task-meta">${escapeHtml(t.course)} · ${formatDate(t.deadline)}</p>
        <p class="tags">
          <span class="tag status-${t.status}">${statusLabel[t.status]}</span>
          <span class="tag prio-${t.priority}">Prioritas ${priorityLabel[t.priority]}</span>
        </p>
      </div>
      <div class="task-actions">
        <button class="btn small" data-action="edit">Edit</button>
        <button class="btn small danger" data-action="delete">Hapus</button>
      </div>
    </li>`
}

// ===== Events (event delegation) =====
app.addEventListener('submit', (e) => {
  const form = e.target as HTMLFormElement
  if (form.id !== 'task-form') return
  e.preventDefault()
  const data = new FormData(form)
  const input: TaskInput = {
    title: String(data.get('title')).trim(),
    course: String(data.get('course')).trim(),
    deadline: String(data.get('deadline') ?? ''),
    priority: data.get('priority') as Priority,
  }
  if (!input.title || !input.course) return
  if (editingId !== null) updateTask(editingId, input)
  else addTask(input)
  editingId = null
  render()
})

app.addEventListener('click', (e) => {
  const target = e.target as HTMLElement
  const filterBtn = target.closest<HTMLElement>('[data-filter]')
  if (filterBtn) {
    filter = filterBtn.dataset.filter as FilterValue
    return render()
  }
  if (target.id === 'cancel-edit') {
    editingId = null
    return render()
  }
  const actionEl = target.closest<HTMLElement>('[data-action]')
  const li = target.closest<HTMLElement>('.task')
  if (!actionEl || !li) return
  const id = Number(li.dataset.id)
  switch (actionEl.dataset.action) {
    case 'toggle':
      toggleTask(id)
      break
    case 'edit':
      editingId = id
      break
    case 'delete':
      if (!confirm('Hapus tugas ini?')) return
      deleteTask(id)
      if (editingId === id) editingId = null
      break
  }
  render()
})

render()

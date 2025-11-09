import { ref, watch } from 'vue'

export interface Task {
    id: string,
    title: string,
    completed: boolean
    pomodorosCompleted: number
    pomodorosTarget: number
    createdAt: string
}

export interface TimerSession {
    taskId: string
    startTime: string
    endTime: string
    duration: number
    type: 'pomodoro' | 'shortBreak' | 'longBreak'
}

interface Database {
    tasks: Task[]
    sessions: TimerSession[]
}

const STORAGE_KEY = 'aion-database'

function loadDatabase(): Database {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
        return JSON.parse(stored)
    } 
    return { tasks: [], sessions: [] }
}

function saveDatabase(db: Database) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db))
}

export const database = ref<Database>(loadDatabase())

watch(database, (newDb) => {
    saveDatabase(newDb)
}, { deep: true })

export function addTask(title: string, pomodorosTarget: number) {
    const task: Task = {
        id: Date.now().toString(),
        title,
        completed: false,
        pomodorosCompleted: 0,
        pomodorosTarget,
        createdAt: new Date().toISOString(),
    }
    database.value.tasks.push(task)
    return task
}

export function updateTask(id: string, updates: Partial<Task>){
    const task = database.value.tasks.find(t => t.id === id)
    if (task) {
        Object.assign(task, updates)
    }
}

export function deleteTask(id: string) {
    database.value.tasks = database.value.tasks.filter(t => t.id !== id)
    database.value.sessions = database.value.sessions.filter(s => s.taskId !== id)
}

export function addSession(session: TimerSession) {
    database.value.sessions.push(session)

    if (session.type === 'pomodoro') {
        const task = database.value.tasks.find(t => t.id === session.taskId)
        if (task) {
            task.pomodorosCompleted++
        }
    }
}
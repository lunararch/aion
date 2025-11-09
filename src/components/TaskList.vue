<script setup lang="ts">
import { defineProps } from 'vue'
import { updateTask, deleteTask, type Task } from '../services/database'
import { usePomodoro } from '../composables/usePomodoro'

defineProps<{ tasks: Task[] }>()

const { start, currentTask } = usePomodoro()

function toggleComplete(task: Task) {
  updateTask(task.id, { completed: !task.completed })
}

function startTaskTimer(task: Task) {
  start(task)
}
</script>

<template>
  <div class="task-list">
    <div v-if="tasks.length === 0" class="empty-state">
      No tasks yet. Add one to get started!
    </div>
    
    <div
      v-for="task in tasks"
      :key="task.id"
      class="task-item"
      :class="{ active: currentTask?.id === task.id }"
    >
      <div class="task-content">
        <input
          type="checkbox"
          :checked="task.completed"
          @change="toggleComplete(task)"
        />
        <div class="task-info">
          <span class="task-title">{{ task.title }}</span>
          <span class="task-progress">
            {{ task.pomodorosCompleted }}/{{ task.pomodorosTarget }} 🍅
          </span>
        </div>
      </div>
      <div class="task-actions">
        <button @click="startTaskTimer(task)" class="btn-start">▶</button>
        <button @click="deleteTask(task.id)" class="btn-delete">🗑️</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.task-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.empty-state {
  text-align: center;
  color: #888;
  padding: 2rem;
}

.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: #1a1a1a;
  border-radius: 8px;
  border: 2px solid transparent;
  transition: border-color 0.2s;
}

.task-item.active {
  border-color: #646cff;
}

.task-content {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
}

.task-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.task-title {
  font-weight: 500;
}

.task-progress {
  font-size: 0.9em;
  color: #888;
}

.task-actions {
  display: flex;
  gap: 0.5rem;
}

.btn-start,
.btn-delete {
  background: transparent;
  border: 1px solid #444;
  padding: 0.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1em;
}

.btn-start:hover {
  border-color: #646cff;
}

.btn-delete:hover {
  border-color: #f44;
}
</style>
<script setup lang="ts">
import { ref } from 'vue'
import { addTask } from '../services/database'

const taskTitle = ref('')
const pomodorosTarget = ref(4)

function handleSubmit() {
  if (taskTitle.value.trim()) {
    addTask(taskTitle.value.trim(), pomodorosTarget.value)
    taskTitle.value = ''
    pomodorosTarget.value = 4
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="add-task-form">
    <input
      v-model="taskTitle"
      type="text"
      placeholder="New task..."
      class="task-input"
    />
    <input
      v-model.number="pomodorosTarget"
      type="number"
      min="1"
      class="pomodoro-input"
      title="Target pomodoros"
    />
    <button type="submit" class="btn-add">Add</button>
  </form>
</template>

<style scoped>
.add-task-form {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.task-input {
  flex: 1;
  padding: 0.75rem;
  border: 1px solid #444;
  border-radius: 4px;
  background: #1a1a1a;
  color: inherit;
  font-size: 1em;
}

.pomodoro-input {
  width: 60px;
  padding: 0.75rem;
  border: 1px solid #444;
  border-radius: 4px;
  background: #1a1a1a;
  color: inherit;
  text-align: center;
}

.btn-add {
  padding: 0.75rem 1.5rem;
  background: #646cff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
}

.btn-add:hover {
  background: #535bf2;
}
</style>
<script setup lang="ts">
import { computed } from 'vue';
import { database } from './services/database';
import TimerDisplay from './components/TimerDisplay.vue'
import TaskList from './components/TaskList.vue'
import AddTask from './components/AddTask.vue'

const activeTasks = computed(() => 
  database.value.tasks.filter(t => !t.completed)
)
</script>

<template>
  <div class="app-container">
    <header>
      <h1>⏱️ Aion</h1>
      <p class="subtitle">Pomodoro Timer & Task Tracker</p>
    </header>

    <main>
      <TimerDisplay />
      
      <section class="tasks-section">
        <h2>Tasks</h2>
        <AddTask />
        <TaskList :tasks="activeTasks" />
      </section>
    </main>
  </div>
</template>

<style scoped>
.app-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 1rem;
}

header {
  text-align: center;
  margin-bottom: 2rem;
}

header h1 {
  margin: 0;
  font-size: 2.5em;
}

.subtitle {
  color: #888;
  margin: 0.5rem 0;
}

.tasks-section {
  margin-top: 2rem;
}

.tasks-section h2 {
  font-size: 1.5em;
  margin-bottom: 1rem;
}
</style>

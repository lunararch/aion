<script setup lang="ts">
import { usePomodoro } from '../composables/usePomodoro'

const { formattedTime, isRunning, mode, progress, start, pause, reset, switchMode } = usePomodoro()
</script>

<template>
  <div class="timer-container">
    <div class="mode-selector">
      <button 
        :class="{ active: mode === 'pomodoro' }"
        @click="switchMode('pomodoro')"
      >
        Pomodoro
      </button>
      <button 
        :class="{ active: mode === 'shortBreak' }"
        @click="switchMode('shortBreak')"
      >
        Short Break
      </button>
      <button 
        :class="{ active: mode === 'longBreak' }"
        @click="switchMode('longBreak')"
      >
        Long Break
      </button>
    </div>

    <div class="timer-display">
      <svg class="progress-ring" width="200" height="200">
        <circle
          class="progress-ring-bg"
          cx="100"
          cy="100"
          r="90"
        />
        <circle
          class="progress-ring-progress"
          cx="100"
          cy="100"
          r="90"
          :style="{ strokeDashoffset: (565.48 * (100 - progress)) / 100 }"
        />
      </svg>
      <div class="time">{{ formattedTime }}</div>
    </div>

    <div class="controls">
      <button v-if="!isRunning" @click="start()" class="btn-primary">
        Start
      </button>
      <button v-else @click="pause()" class="btn-primary">
        Pause
      </button>
      <button @click="reset()" class="btn-secondary">
        Reset
      </button>
    </div>
  </div>
</template>

<style scoped>
.timer-container {
  text-align: center;
}

.mode-selector {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  margin-bottom: 2rem;
}

.mode-selector button {
  padding: 0.5rem 1rem;
  border-radius: 4px;
  border: 1px solid #444;
  background: transparent;
  cursor: pointer;
  transition: all 0.2s;
}

.mode-selector button.active {
  background: #646cff;
  border-color: #646cff;
}

.timer-display {
  position: relative;
  display: inline-block;
  margin: 2rem 0;
}

.progress-ring {
  transform: rotate(-90deg);
}

.progress-ring-bg {
  fill: none;
  stroke: #333;
  stroke-width: 8;
}

.progress-ring-progress {
  fill: none;
  stroke: #646cff;
  stroke-width: 8;
  stroke-linecap: round;
  stroke-dasharray: 565.48;
  transition: stroke-dashoffset 1s linear;
}

.time {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 3rem;
  font-weight: bold;
  font-variant-numeric: tabular-nums;
}

.controls {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn-primary {
  padding: 0.75rem 2rem;
  font-size: 1.1em;
  background: #646cff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}

.btn-primary:hover {
  background: #535bf2;
}

.btn-secondary {
  padding: 0.75rem 1.5rem;
  font-size: 1.1em;
  background: transparent;
  border: 1px solid #444;
  border-radius: 8px;
  cursor: pointer;
}

.btn-secondary:hover {
  border-color: #646cff;
}
</style>
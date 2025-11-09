import { ref, computed } from 'vue'
import { addSession, type Task } from '../services/database'

export type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak'

const POMODORO_DURATION = 25 * 60
const SHORT_BREAK_DURATION = 5 * 60
const LONG_BREAK_DURATION = 15 * 60

export function usePomodoro() {
    const timeLeft = ref(POMODORO_DURATION)
    const isRunning = ref(false)
    const mode = ref<TimerMode>('pomodoro')
    const currentTask = ref<Task | null>(null)
    const sessionStartTime = ref<string | null>(null)

    let intervalId: number | null = null

    const duration = computed(() => {
        switch(mode.value) {
            case 'pomodoro': return POMODORO_DURATION
            case 'shortBreak': return SHORT_BREAK_DURATION
            case 'longBreak': return LONG_BREAK_DURATION
        }
    })

    const progress = computed(() => {
        return ((duration.value - timeLeft.value) / duration.value) * 100
    })

    const formattedTime = computed(() => {
        const minutes = Math.floor(timeLeft.value / 60)
        const seconds = timeLeft.value % 60
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    })

    function start(task?: Task){
        if (!isRunning.value) {
            if (task){
                currentTask.value = task
            }
            isRunning.value = true
            sessionStartTime.value = new Date().toISOString()

            intervalId = window.setInterval(() => {
                if (timeLeft.value > 0){
                    timeLeft.value--
                } else {
                    complete()
                }
            }, 1000)
        }
    }

    function pause() {
        isRunning.value = false
        if (intervalId){
            clearInterval(intervalId)
            intervalId = null
        }
    }

    function reset() {
        pause()
        timeLeft.value = duration.value
        sessionStartTime.value = null
    }

    function complete() {
        pause()

        if (currentTask.value && sessionStartTime.value) {
            addSession({
                taskId: currentTask.value.id,
                startTime: sessionStartTime.value,
                endTime: new Date().toISOString(),
                duration: duration.value,
                type: mode.value,
            })
        }

        if ('Notification' in window  && Notification.permission === 'granted') {
            new Notification('Aion Timer', {
                body: mode.value === 'pomodoro' ? 'Time for a break!' : 'Time to focus!',
            })
        }

        if (mode.value === 'pomodoro') {
            switchMode('shortBreak')
        } else {
            switchMode('pomodoro')
        }
    }

    function switchMode(newMode: TimerMode) {
        reset()
        mode.value = newMode
        timeLeft.value = duration.value
    }

    if ('Notification' in window && Notification.permission !== 'granted') {
        Notification.requestPermission()
    }

    return {
        timeLeft,
        isRunning,
        mode,
        currentTask,
        progress,
        formattedTime,
        start,
        pause,
        reset,
        switchMode,
    }
}
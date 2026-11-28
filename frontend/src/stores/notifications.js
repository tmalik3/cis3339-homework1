import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useNotificationsStore = defineStore('notifications', () => {
  const toasts = ref([])
  let nextId = 1

  function push(type, message, duration = 4500) {
    const id = nextId++
    toasts.value.push({ id, type, message })
    setTimeout(() => dismiss(id), duration)
  }
  function dismiss(id) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }
  const success = (message) => push('success', message)
  const error = (message) => push('error', message, 7000)

  return { toasts, success, error, dismiss }
})

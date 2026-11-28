import { ref } from 'vue'
import { defineStore } from 'pinia'
import { request } from '../api/http'

export const useEnrollmentsStore = defineStore('enrollments', () => {
  const roster = ref([])
  const rosterCourseId = ref('')
  const loading = ref(false)
  const error = ref('')

  async function fetchRoster(courseId = rosterCourseId.value) {
    rosterCourseId.value = courseId
    error.value = ''
    if (!courseId) {
      roster.value = []
      return
    }
    loading.value = true
    try {
      roster.value = await request(`/enrollments?course=${encodeURIComponent(courseId)}`)
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function enroll(student, course) {
    const created = await request('/enrollments', { method: 'POST', body: { student, course } })
    await fetchRoster(course)
    return created
  }

  return { roster, rosterCourseId, loading, error, fetchRoster, enroll }
})

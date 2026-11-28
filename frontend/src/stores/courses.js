import { ref } from 'vue'
import { defineStore } from 'pinia'
import { request } from '../api/http'

export const useCoursesStore = defineStore('courses', () => {
  const courses = ref([])
  const loading = ref(false)
  const error = ref('')

  async function fetchCourses() {
    loading.value = true
    error.value = ''
    try {
      courses.value = await request('/courses')
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function addCourse(payload) {
    const created = await request('/courses', { method: 'POST', body: payload })
    await fetchCourses()
    return created
  }

  async function removeCourse(id) {
    const result = await request(`/courses/${id}`, { method: 'DELETE' })
    courses.value = courses.value.filter((c) => c._id !== id)
    return result
  }

  return { courses, loading, error, fetchCourses, addCourse, removeCourse }
})

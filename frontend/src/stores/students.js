import { ref } from 'vue'
import { defineStore } from 'pinia'
import { request } from '../api/http'

export const useStudentsStore = defineStore('students', () => {
  const students = ref([])
  const loading = ref(false)
  const error = ref('')
  const query = ref('')

  async function fetchStudents(search = query.value) {
    loading.value = true
    error.value = ''
    query.value = search
    try {
      const qs = search ? `?search=${encodeURIComponent(search)}` : ''
      students.value = await request(`/students${qs}`)
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function addStudent(payload) {
    const created = await request('/students', { method: 'POST', body: payload })
    await fetchStudents()
    return created
  }

  async function removeStudent(id) {
    const result = await request(`/students/${id}`, { method: 'DELETE' })
    students.value = students.value.filter((s) => s._id !== id)
    return result
  }

  return { students, loading, error, query, fetchStudents, addStudent, removeStudent }
})

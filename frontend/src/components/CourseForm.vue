<script setup>
import { reactive, ref } from 'vue'
import { useCoursesStore } from '../stores/courses'
import { useNotificationsStore } from '../stores/notifications'

const courses = useCoursesStore()
const notify = useNotificationsStore()

const form = reactive({ courseId: '', name: '' })
const errors = ref({})
const serverError = ref('')
const submitting = ref(false)

function validate() {
  const e = {}
  if (!form.courseId.trim()) e.courseId = 'Enter a course ID, such as CIS 3339.'
  if (!form.name.trim()) e.name = 'Enter the course name.'
  errors.value = e
  return Object.keys(e).length === 0
}

async function submit() {
  serverError.value = ''
  if (!validate()) return
  submitting.value = true
  try {
    const created = await courses.addCourse({ ...form })
    notify.success(`Added course ${created.courseId}.`)
    Object.assign(form, { courseId: '', name: '' })
    errors.value = {}
  } catch (e) {
    serverError.value = e.message
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section class="card" aria-labelledby="add-course-heading">
    <h2 id="add-course-heading">Add a course</h2>
    <form novalidate @submit.prevent="submit">
      <div class="field" :class="{ 'field--invalid': errors.courseId }">
        <label for="c-id">Course ID</label>
        <input id="c-id" v-model="form.courseId" type="text" autocomplete="off" :aria-invalid="!!errors.courseId" aria-describedby="c-id-err" />
        <p id="c-id-err" class="field__error">{{ errors.courseId }}</p>
      </div>
      <div class="field" :class="{ 'field--invalid': errors.name }">
        <label for="c-name">Course name</label>
        <input id="c-name" v-model="form.name" type="text" autocomplete="off" :aria-invalid="!!errors.name" aria-describedby="c-name-err" />
        <p id="c-name-err" class="field__error">{{ errors.name }}</p>
      </div>
      <p v-if="serverError" class="status status--error" role="alert">{{ serverError }}</p>
      <button type="submit" class="btn btn--primary" :disabled="submitting">
        {{ submitting ? 'Adding…' : 'Add course' }}
      </button>
    </form>
  </section>
</template>

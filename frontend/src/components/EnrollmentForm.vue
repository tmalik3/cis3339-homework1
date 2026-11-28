<script setup>
import { ref } from 'vue'
import { useStudentsStore } from '../stores/students'
import { useCoursesStore } from '../stores/courses'
import { useEnrollmentsStore } from '../stores/enrollments'
import { useNotificationsStore } from '../stores/notifications'
import StatusMessage from './StatusMessage.vue'

const students = useStudentsStore()
const courses = useCoursesStore()
const enrollments = useEnrollmentsStore()
const notify = useNotificationsStore()

const studentId = ref('')
const courseId = ref('')
const error = ref('')
const submitting = ref(false)

async function submit() {
  error.value = ''
  if (!studentId.value || !courseId.value) {
    error.value = 'Choose both a student and a course.'
    return
  }
  submitting.value = true
  try {
    const created = await enrollments.enroll(studentId.value, courseId.value)
    notify.success(`Enrolled ${created.student.name} in ${created.course.courseId}.`)
    studentId.value = ''
    courseId.value = ''
  } catch (e) {
    error.value = e.message
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section class="card" aria-labelledby="enroll-heading">
    <h2 id="enroll-heading">Enroll a student</h2>
    <StatusMessage v-if="students.students.length === 0 || courses.courses.length === 0" type="empty"
      message="Add at least one student and one course before enrolling." />
    <form novalidate @submit.prevent="submit">
      <div class="field">
        <label for="e-student">Student</label>
        <select id="e-student" v-model="studentId">
          <option value="" disabled>Select a student</option>
          <option v-for="s in students.students" :key="s._id" :value="s._id">{{ s.name }} ({{ s.studentId }})</option>
        </select>
      </div>
      <div class="field">
        <label for="e-course">Course</label>
        <select id="e-course" v-model="courseId">
          <option value="" disabled>Select a course</option>
          <option v-for="c in courses.courses" :key="c._id" :value="c._id">{{ c.courseId }} – {{ c.name }}</option>
        </select>
      </div>
      <p v-if="error" class="status status--error" role="alert">{{ error }}</p>
      <button type="submit" class="btn btn--primary" :disabled="submitting">
        {{ submitting ? 'Enrolling…' : 'Enroll student' }}
      </button>
    </form>
  </section>
</template>

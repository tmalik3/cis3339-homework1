<script setup>
import { onMounted } from 'vue'
import { useStudentsStore } from '../stores/students'
import { useCoursesStore } from '../stores/courses'
import { useEnrollmentsStore } from '../stores/enrollments'
import EnrollmentForm from '../components/EnrollmentForm.vue'
import EnrollmentRoster from '../components/EnrollmentRoster.vue'

const students = useStudentsStore()
const courses = useCoursesStore()
const enrollments = useEnrollmentsStore()

onMounted(async () => {
  // Dropdown options always come from the backend. Clear any stale search filter first.
  await Promise.all([students.fetchStudents(''), courses.fetchCourses()])
  // Drop a remembered course selection if that course was deleted meanwhile.
  if (!courses.courses.some((c) => c._id === enrollments.rosterCourseId)) {
    await enrollments.fetchRoster('')
  } else {
    await enrollments.fetchRoster()
  }
})
</script>

<template>
  <h1>Enrollments</h1>
  <div class="layout">
    <EnrollmentForm />
    <EnrollmentRoster />
  </div>
</template>

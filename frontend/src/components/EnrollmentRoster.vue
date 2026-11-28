<script setup>
import { computed } from 'vue'
import { useCoursesStore } from '../stores/courses'
import { useEnrollmentsStore } from '../stores/enrollments'
import StatusMessage from './StatusMessage.vue'

const courses = useCoursesStore()
const enrollments = useEnrollmentsStore()

const selected = computed({
  get: () => enrollments.rosterCourseId,
  set: (id) => enrollments.fetchRoster(id),
})
const selectedCourse = computed(() => courses.courses.find((c) => c._id === selected.value))
</script>

<template>
  <section class="card" aria-labelledby="roster-heading">
    <h2 id="roster-heading">Course roster</h2>
    <div class="field">
      <label for="r-course">Show students enrolled in</label>
      <select id="r-course" v-model="selected">
        <option value="">Select a course</option>
        <option v-for="c in courses.courses" :key="c._id" :value="c._id">{{ c.courseId }} – {{ c.name }}</option>
      </select>
    </div>
    <StatusMessage v-if="!selected" type="empty" message="Choose a course to see who is enrolled." />
    <StatusMessage v-else-if="enrollments.loading" message="Loading roster…" />
    <StatusMessage v-else-if="enrollments.error" type="error" :message="enrollments.error" />
    <StatusMessage v-else-if="enrollments.roster.length === 0" type="empty"
      :message="`No students are enrolled in ${selectedCourse ? selectedCourse.courseId : 'this course'} yet.`" />
    <div v-else class="table-wrap">
      <table>
        <caption class="visually-hidden">Students enrolled in {{ selectedCourse ? selectedCourse.courseId : 'the selected course' }}</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Student ID</th>
            <th scope="col">Phone</th>
            <th scope="col">ZIP</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="e in enrollments.roster" :key="e._id">
            <td>{{ e.student.name }}</td>
            <td>{{ e.student.studentId }}</td>
            <td>{{ e.student.phone }}</td>
            <td>{{ e.student.zip }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

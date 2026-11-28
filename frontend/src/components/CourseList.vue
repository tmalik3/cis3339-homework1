<script setup>
import { useCoursesStore } from '../stores/courses'
import { useNotificationsStore } from '../stores/notifications'
import StatusMessage from './StatusMessage.vue'

const courses = useCoursesStore()
const notify = useNotificationsStore()

async function remove(course) {
  if (!confirm(`Delete ${course.courseId}? Its enrollments will also be removed.`)) return
  try {
    const result = await courses.removeCourse(course._id)
    notify.success(`Deleted ${course.courseId} and ${result.enrollmentsRemoved} enrollment(s).`)
  } catch (e) {
    notify.error(e.message)
  }
}
</script>

<template>
  <section aria-labelledby="course-list-heading">
    <h2 id="course-list-heading">All courses</h2>
    <StatusMessage v-if="courses.loading" message="Loading courses…" />
    <StatusMessage v-else-if="courses.error" type="error" :message="courses.error" />
    <StatusMessage v-else-if="courses.courses.length === 0" type="empty" message="No courses yet. Add one using the form." />
    <div v-else class="table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Course ID</th>
            <th scope="col">Name</th>
            <th scope="col"><span class="visually-hidden">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in courses.courses" :key="c._id">
            <td>{{ c.courseId }}</td>
            <td>{{ c.name }}</td>
            <td class="actions">
              <button type="button" class="btn btn--danger" :aria-label="`Delete ${c.courseId}`" @click="remove(c)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

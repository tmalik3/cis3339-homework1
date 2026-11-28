<script setup>
import { useStudentsStore } from '../stores/students'
import { useNotificationsStore } from '../stores/notifications'
import StatusMessage from './StatusMessage.vue'

const students = useStudentsStore()
const notify = useNotificationsStore()

async function remove(student) {
  if (!confirm(`Delete ${student.name}? Their enrollments will also be removed.`)) return
  try {
    const result = await students.removeStudent(student._id)
    notify.success(`Deleted ${student.name} and ${result.enrollmentsRemoved} enrollment(s).`)
  } catch (e) {
    notify.error(e.message)
  }
}
</script>

<template>
  <section aria-labelledby="student-list-heading">
    <h2 id="student-list-heading">{{ students.query ? `Results for “${students.query}”` : 'All students' }}</h2>
    <StatusMessage v-if="students.loading" message="Loading students…" />
    <StatusMessage v-else-if="students.error" type="error" :message="students.error" />
    <StatusMessage
      v-else-if="students.students.length === 0"
      type="empty"
      :message="students.query ? 'No students match your search.' : 'No students yet. Add one using the form.'"
    />
    <div v-else class="table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Student ID</th>
            <th scope="col">Phone</th>
            <th scope="col">ZIP</th>
            <th scope="col"><span class="visually-hidden">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in students.students" :key="s._id">
            <td>{{ s.name }}</td>
            <td>{{ s.studentId }}</td>
            <td>{{ s.phone }}</td>
            <td>{{ s.zip }}</td>
            <td class="actions">
              <button type="button" class="btn btn--danger" :aria-label="`Delete ${s.name}`" @click="remove(s)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

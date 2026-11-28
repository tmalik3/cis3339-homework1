<script setup>
import { onMounted } from 'vue'
import { useStudentsStore } from '../stores/students'
import StudentForm from '../components/StudentForm.vue'
import StudentSearch from '../components/StudentSearch.vue'
import StudentTable from '../components/StudentTable.vue'

const students = useStudentsStore()
onMounted(() => students.fetchStudents())
</script>

<template>
  <h1>Students</h1>
  <div class="layout">
    <StudentForm />
    <div class="stack">
      <StudentSearch />
      <StudentTable />
    </div>
  </div>
</template>

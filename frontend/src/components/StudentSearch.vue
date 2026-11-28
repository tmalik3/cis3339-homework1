<script setup>
import { ref } from 'vue'
import { useStudentsStore } from '../stores/students'

const students = useStudentsStore()
const term = ref(students.query)

function search() {
  students.fetchStudents(term.value.trim())
}
function clear() {
  term.value = ''
  students.fetchStudents('')
}
</script>

<template>
  <form class="search" role="search" @submit.prevent="search">
    <label for="student-search">Search students by name or ID</label>
    <div class="search__row">
      <input id="student-search" v-model="term" type="search" autocomplete="off" />
      <button type="submit" class="btn btn--primary">Search</button>
      <button v-if="students.query" type="button" class="btn" @click="clear">Clear</button>
    </div>
  </form>
</template>

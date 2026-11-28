<script setup>
import { onMounted } from 'vue'
import { useCoursesStore } from '../stores/courses'
import CourseForm from '../components/CourseForm.vue'
import CourseList from '../components/CourseList.vue'

const courses = useCoursesStore()
onMounted(() => courses.fetchCourses())
</script>

<template>
  <h1>Courses</h1>
  <div class="layout">
    <CourseForm />
    <CourseList />
  </div>
</template>

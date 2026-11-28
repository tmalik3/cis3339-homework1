<script setup>
import AppNav from './components/AppNav.vue'
import AppToasts from './components/AppToasts.vue'
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <AppNav />
  <main id="main" class="page">
    <RouterView />
  </main>
  <AppToasts />
</template>

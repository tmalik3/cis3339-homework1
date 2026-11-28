<script setup>
defineProps({
  type: { type: String, default: 'info' }, // info | error | empty
  message: { type: String, required: true },
})
</script>

<template>
  <p class="status" :class="`status--${type}`" :role="type === 'error' ? 'alert' : 'status'">{{ message }}</p>
</template>

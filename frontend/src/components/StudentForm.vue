<script setup>
import { reactive, ref } from 'vue'
import { useStudentsStore } from '../stores/students'
import { useNotificationsStore } from '../stores/notifications'

const students = useStudentsStore()
const notify = useNotificationsStore()

const form = reactive({ name: '', studentId: '', phone: '', zip: '' })
const errors = ref({})
const serverError = ref('')
const submitting = ref(false)

function validate() {
  const e = {}
  if (!form.name.trim()) e.name = 'Enter the student’s name.'
  if (!form.studentId.trim()) e.studentId = 'Enter a student ID.'
  else if (!/^\d+$/.test(form.studentId.trim())) e.studentId = 'Student ID must contain digits only.'
  if (!form.phone.trim()) e.phone = 'Enter a phone number.'
  else if (!/^[\d\s()+\-.]{7,20}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number, such as 555-1234.'
  if (!form.zip.trim()) e.zip = 'Enter a ZIP code.'
  else if (!/^\d{5}(-\d{4})?$/.test(form.zip.trim())) e.zip = 'ZIP code must be 5 digits.'
  errors.value = e
  return Object.keys(e).length === 0
}

async function submit() {
  serverError.value = ''
  if (!validate()) return
  submitting.value = true
  try {
    const created = await students.addStudent({ ...form })
    notify.success(`Added ${created.name} (ID ${created.studentId}).`)
    Object.assign(form, { name: '', studentId: '', phone: '', zip: '' })
    errors.value = {}
  } catch (e) {
    serverError.value = e.message
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section class="card" aria-labelledby="add-student-heading">
    <h2 id="add-student-heading">Add a student</h2>
    <form novalidate @submit.prevent="submit">
      <div class="field" :class="{ 'field--invalid': errors.name }">
        <label for="s-name">Name</label>
        <input id="s-name" v-model="form.name" type="text" autocomplete="off" :aria-invalid="!!errors.name" aria-describedby="s-name-err" />
        <p id="s-name-err" class="field__error">{{ errors.name }}</p>
      </div>
      <div class="field" :class="{ 'field--invalid': errors.studentId }">
        <label for="s-id">Student ID</label>
        <input id="s-id" v-model="form.studentId" type="text" inputmode="numeric" autocomplete="off" :aria-invalid="!!errors.studentId" aria-describedby="s-id-err" />
        <p id="s-id-err" class="field__error">{{ errors.studentId }}</p>
      </div>
      <div class="field" :class="{ 'field--invalid': errors.phone }">
        <label for="s-phone">Phone</label>
        <input id="s-phone" v-model="form.phone" type="tel" autocomplete="off" :aria-invalid="!!errors.phone" aria-describedby="s-phone-err" />
        <p id="s-phone-err" class="field__error">{{ errors.phone }}</p>
      </div>
      <div class="field" :class="{ 'field--invalid': errors.zip }">
        <label for="s-zip">ZIP code</label>
        <input id="s-zip" v-model="form.zip" type="text" inputmode="numeric" autocomplete="off" :aria-invalid="!!errors.zip" aria-describedby="s-zip-err" />
        <p id="s-zip-err" class="field__error">{{ errors.zip }}</p>
      </div>
      <p v-if="serverError" class="status status--error" role="alert">{{ serverError }}</p>
      <button type="submit" class="btn btn--primary" :disabled="submitting">
        {{ submitting ? 'Adding…' : 'Add student' }}
      </button>
    </form>
  </section>
</template>

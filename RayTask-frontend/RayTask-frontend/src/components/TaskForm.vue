<template>
  <div class="form">
    <input v-model="title" placeholder="Título de la tarea" />
    <input v-model="userId" placeholder="User ID (opcional)" />
    <button @click="add" :disabled="!title">Agregar</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const title = ref('');
const userId = ref('');
const emitEvent = defineEmits(['added']);

const add = async () => {
  const body = { 
    title: title.value, 
    userId: userId.value ? Number(userId.value) : null 
  };

  try {
    await fetch('http://localhost:3000/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    title.value = '';
    userId.value = '';

    emitEvent('added');
  } catch (err) {
    console.error('Error adding task', err);
  }
};
</script>

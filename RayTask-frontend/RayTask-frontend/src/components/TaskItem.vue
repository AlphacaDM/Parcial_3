<template>
  <div class="task">
    <div>
      <div class="title">{{ task.title }}</div>
      <div style="font-size:12px;color:#475569;">{{ task.description || '' }}</div>
    </div>

    <div class="controls">
      <select v-model="localStatus" @change="changeStatus">
        <option value="todo">todo</option>
        <option value="doing">doing</option>
        <option value="done">done</option>
      </select>

      <button class="secondary" @click="del">Eliminar</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  task: { type: Object, required: true }
});

const emit = defineEmits(['deleted','statusChanged']);

const localStatus = ref(props.task.status);

// Sync when parent updates the task
watch(() => props.task.status, newVal => {
  localStatus.value = newVal;
});

const changeStatus = async () => {
  try {
    await fetch(`http://localhost:3000/tasks/${props.task.id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: localStatus.value })
    });
    emit('statusChanged');
  } catch (err) {
    console.error('Error updating status', err);
  }
};

const del = async () => {
  try {
    await fetch(`http://localhost:3000/tasks/${props.task.id}`, {
      method: 'DELETE'
    });
    emit('deleted');
  } catch (err) {
    console.error('Error deleting', err);
  }
};
</script>

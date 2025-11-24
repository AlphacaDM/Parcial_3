<template>
  <div>
    <TaskForm @added="fetchTasks" />
    <div class="board">
      <div class="col">
        <h3>To Do</h3>
        <TaskItem v-for="t in tasksTodo" :key="t.id" :task="t" @deleted="fetchTasks" @statusChanged="fetchTasks" />
      </div>
      <div class="col">
        <h3>Doing</h3>
        <TaskItem v-for="t in tasksDoing" :key="t.id" :task="t" @deleted="fetchTasks" @statusChanged="fetchTasks" />
      </div>
      <div class="col">
        <h3>Done</h3>
        <TaskItem v-for="t in tasksDone" :key="t.id" :task="t" @deleted="fetchTasks" @statusChanged="fetchTasks" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import TaskForm from '../components/TaskForm.vue';
import TaskItem from '../components/TaskItem.vue';

const tasks = ref([]);

const fetchTasks = async () => {
  try {
    const res = await fetch('http://localhost:3000/tasks');
    tasks.value = await res.json();
  } catch (err) {
    console.error('Error fetching tasks', err);
    tasks.value = [];
  }
};

const tasksTodo = computed(() => tasks.value.filter(t => t.status === 'todo'));
const tasksDoing = computed(() => tasks.value.filter(t => t.status === 'doing'));
const tasksDone = computed(() => tasks.value.filter(t => t.status === 'done'));

onMounted(fetchTasks);
</script>

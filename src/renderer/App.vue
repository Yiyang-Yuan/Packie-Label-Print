<template>
  <div class="app">
    <h1>Packie Label Print</h1>

    <div class="test-section">
      <h2>System Test</h2>
      <button @click="testLogin">Test Login</button>
      <button @click="testGetOrders">Get Orders</button>
      <button @click="testGetPrinters">Get Printers</button>

      <div v-if="message" class="message">{{ message }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const message = ref('');

async function testLogin() {
  try {
    const result = await window.electronAPI.login('test', 'test123');
    message.value = `Login result: ${JSON.stringify(result)}`;
  } catch (error) {
    message.value = `Error: ${error}`;
  }
}

async function testGetOrders() {
  try {
    const orders = await window.electronAPI.getAllOrders();
    message.value = `Order count: ${orders.length}`;
  } catch (error) {
    message.value = `Error: ${error}`;
  }
}

async function testGetPrinters() {
  try {
    const printers = await window.electronAPI.getPrinters();
    message.value = `Printer count: ${printers.length}`;
  } catch (error) {
    message.value = `Error: ${error}`;
  }
}
</script>

<style scoped>
.app {
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  color: #2c3e50;
}

.test-section {
  margin-top: 30px;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

button {
  margin: 5px;
  padding: 10px 20px;
  background-color:rgb(66, 121, 185);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color:rgb(66, 121, 185);
}

.message {
  margin-top: 15px;
  padding: 10px;
  background-color: #f0f0f0;
  border-radius: 4px;
}
</style>

<template>
    <div id="app-base">
        <!-- Router view for SPA navigation -->
        <router-view />

        <!-- Global Toast for notifications -->
        <Toast />
    </div>
</template>

<script setup>
import { onMounted } from 'vue';
import Toast from 'primevue/toast';

onMounted(() => {
    console.log('CRM App mounted successfully');
});
</script>

<style>
</style>

<template>
    <aside class="w-64 bg-white shadow-lg flex flex-col">
        <!-- Navigation Menu -->
        <NavigationMenu />

        <!-- Hide Button -->
        <div class="p-4 border-t border-border">
            <button class="flex items-center space-x-2 text-muted hover:text-dark transition-colors">
                <IconChevronLeft class="w-4 h-4"/>
                <span class="text-sm">Hide</span>
            </button>
        </div>
    </aside>
</template>

<script setup>
import NavigationMenu from './NavigationMenu.vue';
import { IconChevronLeft } from '@tabler/icons-vue';
</script>

<style scoped>
/* Sidebar-specific styles if needed */
</style>

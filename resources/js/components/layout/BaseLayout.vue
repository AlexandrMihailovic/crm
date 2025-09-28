<template>
    <div class="base-layout min-h-screen bg-accent flex flex-col">
        <!-- Top Header -->
        <AppHeader
            :showPageActions="showHeaderActions"
            :userName="userName"
        />

        <!-- Main Layout -->
        <div class="flex-1 flex">
            <!-- Left Sidebar -->
            <AppSidebar />

            <!-- Main Content -->
            <main class="flex-1 p-6 bg-accent overflow-auto">
                <div class="flex justify-between">
                    <PageTitle :title="pageTitle" />
                    <div>
                        <slot name="action-button"></slot>
                    </div>
                </div>
                <slot></slot>
            </main>
        </div>
    </div>
</template>

<script setup>
import AppHeader from './AppHeader.vue';
import AppSidebar from './AppSidebar.vue';
import PageTitle from './PageTitle.vue';

const props = defineProps({
    pageTitle: {
        type: String,
        default: ''
    },
    showHeaderActions: {
        type: Boolean,
        default: true
    },
    userName: {
        type: String,
        default: 'Adidas'
    }
});
</script>

<style scoped>
.base-layout {
    font-family: 'Roboto', sans-serif;
}

/* Smooth scrollbar */
main::-webkit-scrollbar {
    width: 6px;
}

main::-webkit-scrollbar-track {
    background: transparent;
}

main::-webkit-scrollbar-thumb {
    background: var(--color-border);
    border-radius: 3px;
}

main::-webkit-scrollbar-thumb:hover {
    background: var(--color-muted);
}
</style>

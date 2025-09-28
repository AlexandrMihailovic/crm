<template>
    <div class="mb-6" v-if="title || $slots.default">
        <h1 class="text-2xl  text-dark flex items-center">
            <!-- Icon Before -->
            <span v-if="iconBefore" class="mr-3">
                <component :is="iconBefore" :class="iconClass" />
            </span>

            <!-- Title Text -->
            <span v-if="title">{{ title }}</span>
            <slot v-else></slot>

            <!-- Icon After -->
            <span v-if="iconAfter" class="ml-3">
                <component :is="iconAfter" :class="iconClass" />
            </span>
        </h1>
    </div>
</template>

<script setup>
const props = defineProps({
    title: {
        type: String,
        default: ''
    },
    iconBefore: {
        type: [Object, String],
        default: null
    },
    iconAfter: {
        type: [Object, String],
        default: null
    },
    iconClass: {
        type: String,
        default: 'w-6 h-6 text-foreground'
    }
});
</script>

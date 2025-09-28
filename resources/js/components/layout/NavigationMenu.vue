<template>
    <nav class="flex-1 p-4">
        <ul class="space-y-1">
            <li>
                <router-link
                    :to="`/${currentLocale}`"
                    class="flex items-center space-x-1 p-1 rounded-lg text-dark hover:bg-accent transition-colors"
                    :class="{ 'bg-accent text-primary text-xs text-muted': $route.name === 'dashboard' }"
                >
                    <IconDashboard class="w-5 h-5" :class="$route.name === 'dashboard' ? 'text-primary' : 'text-foreground'"/>
                    <span class="text-xs text-muted">Dashboard</span>
                </router-link>
            </li>

            <li>
                <a href="#" class="flex items-center space-x-1 p-1 rounded-lg text-dark hover:bg-accent transition-colors">
                    <IconTruck class="w-5 h-5 text-foreground"/>
                    <span class="text-xs text-muted">Shipments</span>
                </a>
            </li>

            <li>
                <div class="pl-3">
                    <router-link
                        :to="`/${currentLocale}/monitoring`"
                        class="flex items-center space-x-1 p-1 rounded-lg hover:bg-accent transition-colors"
                        :class="{ 'bg-accent text-primary text-xs text-muted': $route.name === 'monitoring', 'text-dark': $route.name !== 'monitoring' }"
                    >
                        <IconList class="w-5 h-5" :class="$route.name === 'monitoring' ? 'text-primary' : 'text-foreground'"/>
                        <span class="text-xs text-muted">Monitoring list</span>
                    </router-link>
                </div>
            </li>

            <li>
                <a href="#" class="flex items-center space-x-1 p-1 rounded-lg text-dark hover:bg-accent transition-colors">
                    <IconPackage class="w-5 h-5 text-foreground"/>
                    <span class="text-xs text-muted">Products</span>
                </a>
            </li>

            <li>
                <a href="#" class="flex items-center space-x-1 p-1 rounded-lg text-dark hover:bg-accent transition-colors">
                    <IconHistory class="w-5 h-5 text-foreground"/>
                    <span class="text-xs text-muted">History</span>
                </a>
            </li>

            <li>
                <a href="#" class="flex items-center space-x-1 p-1 rounded-lg text-dark hover:bg-accent transition-colors">
                    <IconMapPin class="w-5 h-5 text-foreground"/>
                    <span class="text-xs text-muted">Tracking page</span>
                </a>
            </li>

            <li>
                <a href="#" class="flex items-center space-x-1 p-1 rounded-lg text-dark hover:bg-accent transition-colors">
                    <IconCalendar class="w-5 h-5 text-foreground"/>
                    <span class="text-xs text-muted">Estimated delivery date</span>
                </a>
            </li>

            <li>
                <a href="#" class="flex items-center space-x-1 p-1 rounded-lg text-dark hover:bg-accent transition-colors">
                    <IconChartArea class="w-5 h-5 text-foreground"/>
                    <span class="text-xs text-muted">Analytics</span>
                </a>
            </li>

            <li>
                <a href="#" class="flex items-center space-x-1 p-1 rounded-lg text-dark hover:bg-accent transition-colors">
                    <IconCode class="w-5 h-5 text-foreground"/>
                    <span class="text-xs text-muted">Developer</span>
                </a>
            </li>

            <li>
                <a href="#" class="flex items-center space-x-1 p-1 rounded-lg text-dark hover:bg-accent transition-colors">
                    <IconBell class="w-5 h-5 text-foreground"/>
                    <span class="text-xs text-muted">Notifications</span>
                </a>
            </li>

            <li>
                <a href="#" class="flex items-center space-x-1 p-1 rounded-lg text-dark hover:bg-accent transition-colors">
                    <IconApps class="w-5 h-5 text-foreground"/>
                    <span class="text-xs text-muted">Apps</span>
                </a>
            </li>

            <li>
                <a href="#" class="flex items-center space-x-1 p-1 rounded-lg text-dark hover:bg-accent transition-colors">
                    <IconShoppingCart class="w-5 h-5 text-foreground"/>
                    <span class="text-xs text-muted">Shop management</span>
                </a>
            </li>

            <li>
                <a href="#" class="flex items-center space-x-1 p-1 rounded-lg text-dark hover:bg-accent transition-colors">
                    <IconPlus class="w-5 h-5 text-foreground"/>
                    <span class="text-xs text-muted">Plans & Add-ons</span>
                </a>
            </li>

            <li>
                <a href="#" class="flex items-center space-x-1 p-1 rounded-lg text-dark hover:bg-accent transition-colors">
                    <IconSettings class="w-5 h-5 text-foreground"/>
                    <span class="text-xs text-muted">Settings</span>
                </a>
            </li>
        </ul>
    </nav>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import {
    IconDashboard, IconTruck, IconList, IconPackage, IconHistory,
    IconMapPin, IconCalendar, IconChartArea, IconCode, IconBell,
    IconApps, IconShoppingCart, IconPlus, IconSettings
} from '@tabler/icons-vue';

const route = useRoute();

const currentLocale = computed(() => {
    return route.params.locale || 'en';
});
</script>

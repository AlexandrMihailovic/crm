<template>
    <BaseLayout pageTitle="Dashboard" :showHeaderActions="false">
        <div class="space-y-6">
            <!-- Welcome Section -->
            <div class="bg-white rounded-lg p-6">
                <h2 class="text-xl font-semibold text-dark mb-2">Welcome to ALL TRACKING Portal</h2>
                <p class="text-muted">Manage your shipments and track deliveries from one central dashboard.</p>
            </div>

            <!-- Stats Cards -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div class="bg-white rounded-lg p-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <h3 class="text-sm font-medium text-muted uppercase tracking-wider">Total Shipments</h3>
                            <p class="text-2xl font-bold text-dark mt-2">1,247</p>
                        </div>
                        <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <IconTruck class="w-6 h-6 text-primary"/>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-lg p-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <h3 class="text-sm font-medium text-muted uppercase tracking-wider">In Transit</h3>
                            <p class="text-2xl font-bold text-dark mt-2">89</p>
                        </div>
                        <div class="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                            <IconMapPin class="w-6 h-6 text-secondary"/>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-lg p-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <h3 class="text-sm font-medium text-muted uppercase tracking-wider">Delivered</h3>
                            <p class="text-2xl font-bold text-dark mt-2">1,158</p>
                        </div>
                        <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <IconCheck class="w-6 h-6 text-primary"/>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-lg p-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <h3 class="text-sm font-medium text-muted uppercase tracking-wider">Problems</h3>
                            <p class="text-2xl font-bold text-dark mt-2">22</p>
                        </div>
                        <div class="w-12 h-12 bg-danger/10 rounded-lg flex items-center justify-center">
                            <IconAlertHexagonFilled class="w-6 h-6 text-danger"/>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Recent Activity -->
            <div class="bg-white rounded-lg p-6">
                <h3 class="text-lg font-semibold text-dark mb-4">Recent Activity</h3>
                <div class="space-y-4">
                    <div class="flex items-center space-x-4 p-4 bg-accent rounded-lg">
                        <div class="w-2 h-2 bg-primary rounded-full"></div>
                        <div class="flex-1">
                            <p class="text-sm font-medium text-dark">Package delivered to customer</p>
                            <p class="text-xs text-muted">Tracking #123456789 • 2 minutes ago</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-4 p-4 bg-accent rounded-lg">
                        <div class="w-2 h-2 bg-secondary rounded-full"></div>
                        <div class="flex-1">
                            <p class="text-sm font-medium text-dark">Package in transit</p>
                            <p class="text-xs text-muted">Tracking #987654321 • 15 minutes ago</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-4 p-4 bg-accent rounded-lg">
                        <div class="w-2 h-2 bg-warning rounded-full"></div>
                        <div class="flex-1">
                            <p class="text-sm font-medium text-dark">Delivery attempt failed</p>
                            <p class="text-xs text-muted">Tracking #456789123 • 1 hour ago</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </BaseLayout>
</template>

<script setup>
import { BaseLayout } from '../layout';
import {
    IconTruck, IconMapPin, IconCheck, IconAlertHexagonFilled
} from '@tabler/icons-vue';
</script>

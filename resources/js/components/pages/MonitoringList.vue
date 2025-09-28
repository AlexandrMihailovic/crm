<template>
    <BaseLayout pageTitle="Monitoring list" :showHeaderActions="true">
        <template #action-button>
            <div class="flex items-center space-x-3">
                <Button
                    class="bg-primary text-surface px-4 py-2 rounded-lg hover:bg-secondary transition-colors flex items-center space-x-2 text-sm"
                >
                    <IconPlus class="w-4 h-4" />
                    <span>Add tracking</span>
                </Button>
                <Button
                    class="bg-surface text-dark border border-border px-4 py-2 rounded-lg hover:bg-accent transition-colors flex items-center space-x-2 text-sm"
                >
                    <IconDownload class="w-4 h-4" />
                    <span>Export</span>
                </Button>
            </div>
        </template>

        <!-- Status Filters -->
        <div class="mb-6">
            <div class="flex flex-wrap gap-2">
                <div class="flex items-center space-x-1 bg-surface px-3 py-2 rounded-lg border">
                    <div class="w-2 h-2 bg-warning rounded-full"></div>
                    <span class="text-sm font-medium text-dark">Expired 22</span>
                </div>
                <div class="flex items-center space-x-1 bg-surface px-3 py-2 rounded-lg border">
                    <div class="w-2 h-2 bg-warning rounded-full"></div>
                    <span class="text-sm font-medium text-dark">Alert 22</span>
                </div>
                <div class="flex items-center space-x-1 bg-surface px-3 py-2 rounded-lg border">
                    <div class="w-2 h-2 bg-muted rounded-full"></div>
                    <span class="text-sm font-medium text-dark">Unknown 0</span>
                </div>
                <div class="flex items-center space-x-1 bg-surface px-3 py-2 rounded-lg border">
                    <div class="w-2 h-2 bg-danger rounded-full"></div>
                    <span class="text-sm font-medium text-dark">Problem 22</span>
                </div>
                <div class="flex items-center space-x-1 bg-surface px-3 py-2 rounded-lg border">
                    <div class="w-2 h-2 bg-danger rounded-full"></div>
                    <span class="text-sm font-medium text-dark">Delivery attempt 22</span>
                </div>
                <div class="flex items-center space-x-1 bg-surface px-3 py-2 rounded-lg border">
                    <div class="w-2 h-2 bg-warning rounded-full"></div>
                    <span class="text-sm font-medium text-dark">Return to sender 22</span>
                </div>
                <div class="flex items-center space-x-1 bg-surface px-3 py-2 rounded-lg border">
                    <div class="w-2 h-2 bg-secondary rounded-full"></div>
                    <span class="text-sm font-medium text-dark">Info received 222</span>
                </div>
                <div class="flex items-center space-x-1 bg-surface px-3 py-2 rounded-lg border">
                    <div class="w-2 h-2 bg-secondary rounded-full"></div>
                    <span class="text-sm font-medium text-dark">In transit 22</span>
                </div>
                <div class="flex items-center space-x-1 bg-surface px-3 py-2 rounded-lg border">
                    <div class="w-2 h-2 bg-secondary rounded-full"></div>
                    <span class="text-sm font-medium text-dark">In customs 2222</span>
                </div>
                <div class="flex items-center space-x-1 bg-surface px-3 py-2 rounded-lg border">
                    <div class="w-2 h-2 bg-secondary rounded-full"></div>
                    <span class="text-sm font-medium text-dark">Pick up 33</span>
                </div>
                <div class="flex items-center space-x-1 bg-surface px-3 py-2 rounded-lg border">
                    <div class="w-2 h-2 bg-primary rounded-full"></div>
                    <span class="text-sm font-medium text-dark">Delivered 22</span>
                </div>
                <div class="flex items-center space-x-1 bg-surface px-3 py-2 rounded-lg border">
                    <div class="w-2 h-2 bg-primary rounded-full"></div>
                    <span class="text-sm font-medium text-dark">At delivery office 22</span>
                </div>
                <div class="flex items-center space-x-1 bg-surface px-3 py-2 rounded-lg border">
                    <div class="w-2 h-2 bg-danger rounded-full"></div>
                    <span class="text-sm font-medium text-dark">Out</span>
                </div>
            </div>
        </div>

        <!-- Search and Filters -->
        <div class="bg-surface rounded-lg p-6 mb-6">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-4 flex-1">
                    <div class="relative flex-1 max-w-md">
                        <IconSearch class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted"/>
                        <InputText
                            placeholder="Search"
                            class="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>
                    <div class="flex items-center space-x-2">
                        <div class="flex items-center space-x-1 bg-accent px-3 py-2 rounded border">
                            <span class="text-sm text-dark">Shop 3</span>
                            <button class="text-muted hover:text-dark">
                                <IconX class="w-4 h-4"/>
                            </button>
                        </div>
                        <div class="flex items-center space-x-1 bg-accent px-3 py-2 rounded border">
                            <span class="text-sm text-dark">Carrier: 1</span>
                            <button class="text-muted hover:text-dark">
                                <IconX class="w-4 h-4"/>
                            </button>
                        </div>
                        <button class="text-primary text-sm font-medium hover:text-secondary">
                            Clear all
                        </button>
                    </div>
                </div>
                <button class="text-primary text-sm font-medium hover:text-secondary">
                    Add view
                </button>
            </div>

            <!-- Selected Items Actions -->
            <div class="flex items-center space-x-4">
                <div class="flex items-center space-x-2">
                    <Checkbox :binary="true" class="rounded"/>
                    <span class="text-sm text-dark">2 selected</span>
                    <button class="text-primary text-sm font-medium hover:text-secondary">
                        More actions
                    </button>
                </div>
            </div>
        </div>

        <!-- Data Table -->
        <div class="bg-surface rounded-lg overflow-hidden">
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-accent border-b border-border">
                        <tr>
                            <th class="p-4 text-left">
                                <Checkbox :binary="true" class="rounded"/>
                            </th>
                            <th class="p-4 text-left text-sm font-medium text-dark">Order number ↑↓</th>
                            <th class="p-4 text-left text-sm font-medium text-dark">Notes</th>
                            <th class="p-4 text-left text-sm font-medium text-dark">Status ↑↓</th>
                            <th class="p-4 text-left text-sm font-medium text-dark">Substatus ↑↓</th>
                            <th class="p-4 text-left text-sm font-medium text-dark">Source ↑↓</th>
                            <th class="p-4 text-left text-sm font-medium text-dark">Last event</th>
                            <th class="p-4 text-left text-sm font-medium text-dark">Carrier ↑↓</th>
                            <th class="p-4 text-left text-sm font-medium text-dark">Additional carrier(s)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="border-b border-border hover:bg-accent transition-colors" v-for="item in trackingItems" :key="item.id">
                            <td class="p-4">
                                <Checkbox :binary="true" class="rounded"/>
                            </td>
                            <td class="p-4">
                                <div class="flex items-center space-x-2">
                                    <span class="text-sm font-medium text-dark">{{ item.orderNumber }}</span>
                                    <div class="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                                        <span class="text-xs">{{ item.avatar }}</span>
                                    </div>
                                    <button class="text-muted hover:text-dark">
                                        <IconCopy class="w-4 h-4"/>
                                    </button>
                                    <button class="text-muted hover:text-dark">
                                        <IconLink class="w-4 h-4"/>
                                    </button>
                                </div>
                                <div class="text-xs text-muted mt-1">
                                    {{ item.trackingNumber }}
                                </div>
                            </td>
                            <td class="p-4">
                                <button class="text-muted hover:text-dark">
                                    <IconFileText class="w-4 h-4"/>
                                </button>
                            </td>
                            <td class="p-4">
                                <span class="inline-flex items-center px-2 py-1 rounded text-xs font-medium"
                                      :class="item.statusClass">
                                    {{ item.status }}
                                </span>
                            </td>
                            <td class="p-4">
                                <span class="text-sm text-dark">{{ item.substatus }}</span>
                            </td>
                            <td class="p-4">
                                <span class="text-sm text-dark">{{ item.source }}</span>
                            </td>
                            <td class="p-4">
                                <div class="text-sm text-dark">{{ item.lastEvent }}</div>
                                <div class="text-xs text-muted">{{ item.lastEventTime }}</div>
                            </td>
                            <td class="p-4">
                                <div class="flex items-center space-x-2">
                                    <span class="text-sm text-dark">{{ item.carrier }}</span>
                                    <button class="text-muted hover:text-dark">
                                        <IconEdit class="w-4 h-4"/>
                                    </button>
                                </div>
                            </td>
                            <td class="p-4">
                                <div class="flex items-center space-x-2">
                                    <span class="text-sm text-dark">{{ item.additionalCarrier }}</span>
                                    <button class="text-muted hover:text-dark">
                                        <IconEdit class="w-4 h-4"/>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Table Footer -->
            <div class="p-4 border-t border-border">
                <span class="text-sm text-dark">Total: {{ trackingItems.length }}</span>
            </div>
        </div>
    </BaseLayout>
</template>

<script setup>
import {ref} from 'vue';
import { BaseLayout } from '../layout';
import InputText from 'primevue/inputtext';
import Checkbox from 'primevue/checkbox';
import Button from 'primevue/button';
import {
    IconSearch, IconX, IconCopy, IconLink, IconFileText,
    IconEdit, IconPlus, IconDownload
} from '@tabler/icons-vue';

const trackingItems = ref([
    {
        id: 1,
        orderNumber: '1234567...34567890',
        avatar: '👤',
        trackingNumber: '123456789012344778777658',
        status: 'Problem',
        statusClass: 'bg-danger text-surface',
        substatus: 'Rejected by carrier',
        source: 'Web',
        lastEvent: '27 Jun - 08:23 Tracking still not exists in our system.',
        lastEventTime: '',
        carrier: 'FedEx',
        additionalCarrier: 'DHL China Post majority have suffered'
    },
    {
        id: 2,
        orderNumber: '1234567...34567390',
        avatar: '📦',
        trackingNumber: '12345678901234567',
        status: 'Searching',
        statusClass: 'bg-muted text-dark',
        substatus: '-',
        source: 'API',
        lastEvent: '27 Jun - 08:23 Tracking still not exists in our system.',
        lastEventTime: '',
        carrier: 'FedEx',
        additionalCarrier: 'DHL China Post majority have suffered alteration'
    }
]);
</script>

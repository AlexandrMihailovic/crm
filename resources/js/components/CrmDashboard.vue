<template>
    <div class="p-6">
        <!-- Header with PrimeVue Card -->
        <Card class="mb-6">
            <template #header>
                <div class="flex align-items-center justify-content-between p-4 bg-primary text-primary-contrast">
                    <div class="flex align-items-center">
                        <i class="pi pi-chart-line text-3xl mr-3"></i>
                        <h1 class="text-2xl font-bold m-0">{{ $t('dashboard.title') }}</h1>
                    </div>
                    <div class="flex align-items-center gap-2">
                        <LanguageSwitcher />
                        <Button
                            icon="pi pi-plus"
                            :label="$t('dashboard.addContact')"
                            class="p-button-raised p-button-rounded"
                            @click="showAddDialog = true"
                        />
                        <Button
                            icon="pi pi-sign-out"
                            :label="$t('nav.logout')"
                            class="p-button-raised p-button-rounded p-button-danger"
                            @click="logout"
                        />
                    </div>
                </div>
            </template>
            <template #content>
                <p class="text-color-secondary">Welcome to your CRM system built with Laravel, Vue.js, Tailwind CSS, and PrimeVue!</p>
            </template>
        </Card>

        <!-- Stats Cards -->
        <div class="grid">
            <div class="col-12 md:col-6 lg:col-3">
                <Card>
                    <template #content>
                        <div class="flex align-items-center">
                            <div class="bg-blue-100 border-round-2xl p-3 mr-3">
                                <i class="pi pi-users text-blue-600 text-2xl"></i>
                            </div>
                            <div>
                                <div class="text-2xl font-bold text-blue-600">{{ stats.totalContacts }}</div>
                                <div class="text-color-secondary">Total Contacts</div>
                            </div>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-6 lg:col-3">
                <Card>
                    <template #content>
                        <div class="flex align-items-center">
                            <div class="bg-green-100 border-round-2xl p-3 mr-3">
                                <i class="pi pi-shopping-cart text-green-600 text-2xl"></i>
                            </div>
                            <div>
                                <div class="text-2xl font-bold text-green-600">{{ stats.totalDeals }}</div>
                                <div class="text-color-secondary">Active Deals</div>
                            </div>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-6 lg:col-3">
                <Card>
                    <template #content>
                        <div class="flex align-items-center">
                            <div class="bg-orange-100 border-round-2xl p-3 mr-3">
                                <i class="pi pi-calendar text-orange-600 text-2xl"></i>
                            </div>
                            <div>
                                <div class="text-2xl font-bold text-orange-600">{{ stats.todayTasks }}</div>
                                <div class="text-color-secondary">Today's Tasks</div>
                            </div>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-6 lg:col-3">
                <Card>
                    <template #content>
                        <div class="flex align-items-center">
                            <div class="bg-purple-100 border-round-2xl p-3 mr-3">
                                <i class="pi pi-dollar text-purple-600 text-2xl"></i>
                            </div>
                            <div>
                                <div class="text-2xl font-bold text-purple-600">${{ stats.monthlyRevenue.toLocaleString() }}</div>
                                <div class="text-color-secondary">Monthly Revenue</div>
                            </div>
                        </div>
                    </template>
                </Card>
            </div>
        </div>

        <!-- Recent Contacts Table -->
        <Card class="mt-6">
            <template #header>
                <div class="flex align-items-center justify-content-between p-4">
                    <h2 class="text-xl font-semibold m-0">Recent Contacts</h2>
                    <span class="p-input-icon-left">
                        <i class="pi pi-search" />
                        <InputText v-model="searchTerm" placeholder="Search contacts..." class="w-20rem" />
                    </span>
                </div>
            </template>
            <template #content>
                <DataTable
                    :value="filteredContacts"
                    :paginator="true"
                    :rows="10"
                    :loading="loading"
                    responsiveLayout="scroll"
                    stripedRows
                >
                    <Column field="name" header="Name" sortable>
                        <template #body="slotProps">
                            <div class="flex align-items-center">
                                <Avatar
                                    :label="slotProps.data.name.charAt(0)"
                                    class="mr-2"
                                    size="normal"
                                    :style="{ backgroundColor: slotProps.data.color }"
                                />
                                <span class="font-medium">{{ slotProps.data.name }}</span>
                            </div>
                        </template>
                    </Column>
                    <Column field="email" header="Email" sortable></Column>
                    <Column field="company" header="Company" sortable></Column>
                    <Column field="status" header="Status">
                        <template #body="slotProps">
                            <Tag
                                :value="slotProps.data.status"
                                :severity="getStatusSeverity(slotProps.data.status)"
                            />
                        </template>
                    </Column>
                    <Column header="Actions">
                        <template #body="slotProps">
                            <Button
                                icon="pi pi-eye"
                                class="p-button-rounded p-button-text mr-2"
                                @click="viewContact(slotProps.data)"
                                v-tooltip.top="'View Contact'"
                            />
                            <Button
                                icon="pi pi-pencil"
                                class="p-button-rounded p-button-text p-button-warning mr-2"
                                @click="editContact(slotProps.data)"
                                v-tooltip.top="'Edit Contact'"
                            />
                            <Button
                                icon="pi pi-trash"
                                class="p-button-rounded p-button-text p-button-danger"
                                @click="confirmDelete(slotProps.data)"
                                v-tooltip.top="'Delete Contact'"
                            />
                        </template>
                    </Column>
                </DataTable>
            </template>
        </Card>

        <!-- Add Contact Dialog -->
        <Dialog
            v-model:visible="showAddDialog"
            modal
            header="Add New Contact"
            :style="{ width: '50rem' }"
            class="p-fluid"
        >
            <div class="field">
                <label for="name">Name</label>
                <InputText id="name" v-model="newContact.name" required />
            </div>
            <div class="field">
                <label for="email">Email</label>
                <InputText id="email" v-model="newContact.email" type="email" required />
            </div>
            <div class="field">
                <label for="company">Company</label>
                <InputText id="company" v-model="newContact.company" />
            </div>
            <div class="field">
                <label for="status">Status</label>
                <Dropdown
                    id="status"
                    v-model="newContact.status"
                    :options="statusOptions"
                    optionLabel="label"
                    optionValue="value"
                    placeholder="Select Status"
                />
            </div>
            <template #footer>
                <Button label="Cancel" icon="pi pi-times" class="p-button-text" @click="showAddDialog = false" />
                <Button label="Save" icon="pi pi-check" @click="saveContact" />
            </template>
        </Dialog>
    </div>
</template>

<script>
import Card from 'primevue/card';
import Button from 'primevue/button';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import InputText from 'primevue/inputtext';
import Dialog from 'primevue/dialog';
import Dropdown from 'primevue/dropdown';
import Avatar from 'primevue/avatar';
import Tag from 'primevue/tag';
import LanguageSwitcher from './LanguageSwitcher.vue';

export default {
    name: 'CrmDashboard',
    components: {
        Card,
        Button,
        DataTable,
        Column,
        InputText,
        Dialog,
        Dropdown,
        Avatar,
        Tag,
        LanguageSwitcher
    },
    data() {
        return {
            loading: false,
            searchTerm: '',
            showAddDialog: false,
            stats: {
                totalContacts: 245,
                totalDeals: 18,
                todayTasks: 7,
                monthlyRevenue: 125000
            },
            contacts: [
                {
                    id: 1,
                    name: 'John Doe',
                    email: 'john@example.com',
                    company: 'Tech Corp',
                    status: 'active',
                    color: '#3B82F6'
                },
                {
                    id: 2,
                    name: 'Jane Smith',
                    email: 'jane@example.com',
                    company: 'Design Studio',
                    status: 'prospect',
                    color: '#10B981'
                },
                {
                    id: 3,
                    name: 'Mike Johnson',
                    email: 'mike@example.com',
                    company: 'Startup Inc',
                    status: 'inactive',
                    color: '#F59E0B'
                }
            ],
            newContact: {
                name: '',
                email: '',
                company: '',
                status: null
            },
            statusOptions: [
                { label: 'Active', value: 'active' },
                { label: 'Prospect', value: 'prospect' },
                { label: 'Inactive', value: 'inactive' }
            ]
        }
    },
    computed: {
        filteredContacts() {
            if (!this.searchTerm) {
                return this.contacts;
            }
            return this.contacts.filter(contact =>
                contact.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                contact.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                contact.company.toLowerCase().includes(this.searchTerm.toLowerCase())
            );
        }
    },
    methods: {
        getStatusSeverity(status) {
            switch (status) {
                case 'active': return 'success';
                case 'prospect': return 'info';
                case 'inactive': return 'warning';
                default: return 'secondary';
            }
        },
        viewContact(contact) {
            console.log('View contact:', contact);
        },
        editContact(contact) {
            console.log('Edit contact:', contact);
        },
        confirmDelete(contact) {
            console.log('Delete contact:', contact);
        },
        saveContact() {
            console.log('Save contact:', this.newContact);
            this.showAddDialog = false;
            this.newContact = { name: '', email: '', company: '', status: null };
        },
        logout() {
            // Удаляем токен аутентификации
            localStorage.removeItem('isAuthenticated');

            // Показываем уведомление
            this.$toast.add({
                severity: 'info',
                summary: 'Logged Out',
                detail: 'You have been successfully logged out',
                life: 3000
            });

            // Получаем текущий язык из роута
            const currentLocale = this.$route.params.locale || 'en';

            // Перенаправляем на страницу логина с текущим языком
            this.$router.push(`/${currentLocale}/login`);
        }
    }
}
</script>
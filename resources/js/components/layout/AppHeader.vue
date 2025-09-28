<template>
    <header class="bg-white px-6 py-2 shadow shadow-2lx shadow-surface z-1" >
        <div class="flex items-center justify-between">
            <!-- Left Side - Logo -->
            <div class="flex items-center space-x-4">
                <router-link :to="`/${currentLocale}`" class="flex items-center space-x-2 hover:opacity-80 transition-opacity cursor-pointer">
                    <svg width="213" height="38" viewBox="0 0 213 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_23075_27662)">
                            <g clip-path="url(#clip1_23075_27662)">
                                <g clip-path="url(#clip2_23075_27662)">
                                    <path d="M66.1955 23.8952C66.1955 25.0927 65.6106 26.158 64.7055 26.8124C64.6847 26.8263 64.6568 26.8472 64.6359 26.8612H57.5205V14.3291H61.1061V23.2826H66.1467V23.2895C66.1815 23.4845 66.1955 23.6864 66.1955 23.8952Z" fill="#C1121F"/>
                                    <path d="M75.8586 23.8952C75.8586 25.0927 75.2737 26.158 74.3686 26.8124C74.3477 26.8263 74.3199 26.8472 74.299 26.8612H67.1836V14.3291H70.7692V23.2826H75.8098V23.2895C75.8446 23.4845 75.8586 23.6864 75.8586 23.8952Z" fill="#C1121F"/>
                                    <path d="M85.7418 17.9077V26.8612H82.1563V17.9077H78.5498V14.3291H89.3483V17.9077H85.7418Z" fill="#003049"/>
                                    <path d="M94.4303 23.2826V26.8612H90.8447V14.3291H97.1177C100.105 14.3291 101.601 15.819 101.601 18.8058C101.601 21.1939 100.648 22.6281 98.733 23.1015L102.5 26.8612H98.0158L94.4303 23.2826ZM94.4303 17.9077V19.697H97.1177C97.7165 19.697 98.0158 19.3976 98.0158 18.7989C98.0158 18.2001 97.7165 17.9007 97.1177 17.9007H94.4303V17.9077Z" fill="#003049"/>
                                    <path d="M130.35 18.8058L133.936 14.3291H138.419L133.274 20.5951L138.419 26.8612H133.936L130.35 22.3844V26.8612H126.765V14.3291H130.35V18.8058Z" fill="#003049"/>
                                    <path d="M143.431 14.3291V26.8612H139.846V14.3291H143.431Z" fill="#003049"/>
                                    <path d="M152.803 26.8612L149.217 20.9154V26.8612H145.632V14.3291H149.217L152.803 20.5951V14.3291H156.389V26.8612H152.803Z" fill="#003049"/>
                                    <path d="M121.437 23.2826H125.023V26.8612H121.437C119.703 26.8612 118.227 26.2485 117.002 25.0231C115.777 23.7978 115.164 22.3218 115.164 20.5951C115.164 18.8615 115.777 17.3855 117.002 16.1671C117.267 15.9026 117.552 15.6589 117.845 15.45C118.889 14.7051 120.086 14.3291 121.444 14.3291H124.981C124.988 14.3709 124.995 14.4057 124.995 14.4475C125.016 14.6006 125.023 14.7538 125.023 14.9139C125.023 15.6937 124.772 16.4178 124.354 17.0026C124.097 17.3577 123.783 17.664 123.414 17.9147H121.437C120.936 17.9147 120.49 18.033 120.086 18.2697C119.891 18.3881 119.71 18.5273 119.536 18.7014C119.014 19.2236 118.75 19.8571 118.75 20.6021C118.75 21.3401 119.014 21.9737 119.536 22.5028C120.059 23.018 120.692 23.2826 121.437 23.2826Z" fill="#003049"/>
                                    <path d="M165.523 20.3097H169.109V26.8612H164.263C162.53 26.8612 161.054 26.2485 159.828 25.0231C158.603 23.7978 157.99 22.3218 157.99 20.5951C157.99 18.8615 158.603 17.3855 159.828 16.1671C160.441 15.5545 161.116 15.0949 161.861 14.7886C162.599 14.4823 163.4 14.3291 164.263 14.3291H169.06C169.067 14.3918 169.067 14.4475 169.067 14.5101C169.067 15.9304 168.246 17.1627 167.041 17.7476C166.916 17.8102 166.791 17.859 166.665 17.9077H164.242C163.504 17.9147 162.878 18.1723 162.356 18.6944C161.826 19.2166 161.569 19.8502 161.569 20.5951C161.569 21.3331 161.833 21.9667 162.356 22.4958C162.878 23.018 163.511 23.2826 164.256 23.2826H165.516V20.3097H165.523Z" fill="#003049"/>
                                    <path d="M108.1 24.125H106.832L109.158 17.9077L111.428 24.125H110.223V26.8612H115.417L110.94 14.3291H107.355L102.878 26.8612H108.1V24.125Z" fill="#003049"/>
                                    <path d="M48.0033 25.0719L47.3697 26.8612H43.7842L48.2679 14.3291H51.8534L56.3371 26.8612H52.7516L52.118 25.0719H48.0033ZM51.2686 21.4933L50.0572 17.9147L48.8736 21.4933H51.2686Z" fill="#C1121F"/>
                                    <path d="M26.9379 35.3551C24.2366 37.033 21.0548 38.0007 17.6433 38.0007C7.89617 38.0007 0.000976562 30.1055 0.000976562 20.3584C0.000976562 16.9469 0.968729 13.7582 2.64663 11.0638C5.07646 7.15794 8.98228 4.27556 13.5843 3.18945C14.3432 4.28253 14.7888 5.60535 14.7888 7.03958C14.7888 8.12569 14.5312 9.14914 14.0786 10.0542C12.0457 10.7574 10.2912 12.0385 9.00317 13.7094C7.58287 15.5474 6.74044 17.8589 6.74044 20.3584C6.74044 26.3807 11.621 31.2612 17.6433 31.2612C20.1497 31.2612 22.4542 30.4188 24.2923 28.9985C25.9632 27.7105 27.2443 25.956 27.9475 23.923C28.8525 23.4705 29.876 23.2129 30.9621 23.2129C32.3963 23.2129 33.7192 23.6585 34.8122 24.4174C33.7261 29.0194 30.8437 32.9252 26.9379 35.3551Z" fill="#003049"/>
                                    <path d="M17.6438 27.0971C13.919 27.0971 10.9043 24.0824 10.9043 20.3576C10.9043 16.6328 13.919 13.6182 17.6438 13.6182C21.3616 13.6182 24.3832 16.6328 24.3832 20.3576C24.3763 24.0824 21.3616 27.0971 17.6438 27.0971Z" fill="#003049"/>
                                    <path d="M31.5619 14.0427H26.5073C25.094 14.0427 23.9521 12.9009 23.9521 11.4875V6.43991C23.9521 5.02657 25.094 3.88477 26.5073 3.88477H31.5619C32.9752 3.88477 34.117 5.02657 34.117 6.43991V11.4945C34.1101 12.9009 32.9683 14.0427 31.5619 14.0427Z" fill="#C1121F"/>
                                </g>
                            </g>
                        </g>
                        <path d="M175.124 12.2743H172.394V10.2304H175.124C175.496 10.2304 175.798 10.1675 176.029 10.0418C176.261 9.91614 176.429 9.74268 176.535 9.52145C176.645 9.29519 176.701 9.04127 176.701 8.75971C176.701 8.45803 176.645 8.17898 176.535 7.92255C176.429 7.66612 176.261 7.45998 176.029 7.30411C175.798 7.14321 175.496 7.06276 175.124 7.06276H173.39V16H170.742V5.01889H175.124C176.004 5.01889 176.761 5.17979 177.394 5.50158C178.033 5.82337 178.523 6.26583 178.865 6.82896C179.207 7.38707 179.378 8.02562 179.378 8.74462C179.378 9.45357 179.207 10.072 178.865 10.5999C178.523 11.1279 178.033 11.5402 177.394 11.8368C176.761 12.1285 176.004 12.2743 175.124 12.2743ZM180.26 12.0028V11.8444C180.26 11.246 180.346 10.6955 180.517 10.1927C180.688 9.68486 180.939 9.24491 181.271 8.87284C181.603 8.50077 182.013 8.21166 182.5 8.00551C182.988 7.79434 183.551 7.68875 184.19 7.68875C184.833 7.68875 185.399 7.79434 185.887 8.00551C186.379 8.21166 186.792 8.50077 187.124 8.87284C187.455 9.24491 187.707 9.68486 187.878 10.1927C188.049 10.6955 188.134 11.246 188.134 11.8444V12.0028C188.134 12.5961 188.049 13.1466 187.878 13.6544C187.707 14.1572 187.455 14.5972 187.124 14.9743C186.792 15.3464 186.382 15.6355 185.894 15.8416C185.407 16.0478 184.843 16.1508 184.205 16.1508C183.566 16.1508 183.001 16.0478 182.508 15.8416C182.015 15.6355 181.603 15.3464 181.271 14.9743C180.939 14.5972 180.688 14.1572 180.517 13.6544C180.346 13.1466 180.26 12.5961 180.26 12.0028ZM182.802 11.8444V12.0028C182.802 12.3095 182.825 12.5961 182.87 12.8625C182.915 13.129 182.991 13.3628 183.096 13.5639C183.202 13.76 183.345 13.9134 183.526 14.024C183.707 14.1346 183.933 14.1899 184.205 14.1899C184.471 14.1899 184.693 14.1346 184.869 14.024C185.05 13.9134 185.193 13.76 185.298 13.5639C185.404 13.3628 185.479 13.129 185.525 12.8625C185.57 12.5961 185.593 12.3095 185.593 12.0028V11.8444C185.593 11.5477 185.57 11.2687 185.525 11.0072C185.479 10.7407 185.404 10.5069 185.298 10.3058C185.193 10.0997 185.05 9.93877 184.869 9.82313C184.688 9.70748 184.461 9.64966 184.19 9.64966C183.923 9.64966 183.7 9.70748 183.519 9.82313C183.343 9.93877 183.202 10.0997 183.096 10.3058C182.991 10.5069 182.915 10.7407 182.87 11.0072C182.825 11.2687 182.802 11.5477 182.802 11.8444ZM191.83 9.86084V16H189.288V7.83959H191.664L191.83 9.86084ZM194.243 7.77925L194.198 10.1399C194.097 10.1298 193.962 10.1173 193.791 10.1022C193.62 10.0871 193.476 10.0796 193.361 10.0796C193.064 10.0796 192.808 10.1147 192.592 10.1851C192.38 10.2505 192.204 10.3511 192.064 10.4868C191.928 10.6175 191.827 10.7835 191.762 10.9846C191.702 11.1857 191.674 11.4195 191.679 11.686L191.219 11.3843C191.219 10.8363 191.272 10.3385 191.377 9.891C191.488 9.43849 191.644 9.04882 191.845 8.722C192.046 8.39015 192.29 8.13624 192.576 7.96026C192.863 7.77925 193.185 7.68875 193.542 7.68875C193.668 7.68875 193.791 7.69629 193.911 7.71137C194.037 7.72646 194.148 7.74908 194.243 7.77925ZM199.794 7.83959V9.60441H194.877V7.83959H199.794ZM195.91 5.8108H198.452V13.3377C198.452 13.5539 198.477 13.7223 198.527 13.843C198.577 13.9586 198.663 14.0416 198.783 14.0919C198.909 14.1371 199.075 14.1598 199.281 14.1598C199.427 14.1598 199.548 14.1572 199.643 14.1522C199.739 14.1422 199.829 14.1296 199.915 14.1145V15.9321C199.699 16.0025 199.472 16.0553 199.236 16.0905C199 16.1307 198.748 16.1508 198.482 16.1508C197.939 16.1508 197.474 16.0654 197.087 15.8944C196.704 15.7235 196.413 15.4545 196.212 15.0874C196.011 14.7204 195.91 14.2427 195.91 13.6544V5.8108ZM205.043 13.9486V10.5849C205.043 10.3536 205.011 10.155 204.945 9.98905C204.88 9.82313 204.777 9.69491 204.636 9.60441C204.495 9.50888 204.307 9.46111 204.07 9.46111C203.879 9.46111 203.716 9.49379 203.58 9.55916C203.444 9.62452 203.341 9.72257 203.271 9.85329C203.201 9.98402 203.165 10.1499 203.165 10.3511H200.624C200.624 9.97397 200.707 9.62452 200.873 9.30273C201.044 8.97591 201.285 8.69183 201.597 8.45049C201.913 8.20914 202.29 8.02311 202.728 7.89238C203.17 7.75663 203.663 7.68875 204.206 7.68875C204.855 7.68875 205.433 7.79685 205.941 8.01305C206.454 8.22926 206.858 8.55356 207.155 8.98597C207.452 9.41335 207.6 9.95134 207.6 10.5999V13.941C207.6 14.474 207.63 14.8788 207.691 15.1553C207.751 15.4268 207.836 15.6656 207.947 15.8718V16H205.398C205.277 15.7486 205.187 15.4419 205.126 15.0799C205.071 14.7128 205.043 14.3357 205.043 13.9486ZM205.353 11.0148L205.368 12.3723H204.244C204.008 12.3723 203.806 12.405 203.641 12.4704C203.48 12.5357 203.349 12.6262 203.248 12.7419C203.153 12.8525 203.082 12.9782 203.037 13.119C202.997 13.2598 202.977 13.4081 202.977 13.5639C202.977 13.7148 203.012 13.8505 203.082 13.9712C203.158 14.0869 203.258 14.1774 203.384 14.2427C203.51 14.3081 203.651 14.3408 203.806 14.3408C204.088 14.3408 204.327 14.288 204.523 14.1824C204.724 14.0718 204.877 13.9385 204.983 13.7827C205.089 13.6268 205.141 13.481 205.141 13.3452L205.699 14.386C205.599 14.5871 205.483 14.7908 205.353 14.9969C205.227 15.2031 205.068 15.3941 204.877 15.5701C204.691 15.7411 204.463 15.8818 204.191 15.9925C203.92 16.098 203.59 16.1508 203.203 16.1508C202.7 16.1508 202.238 16.0478 201.815 15.8416C201.398 15.6355 201.064 15.3489 200.812 14.9818C200.561 14.6098 200.435 14.1824 200.435 13.6997C200.435 13.2773 200.511 12.9002 200.661 12.5684C200.817 12.2366 201.051 11.955 201.363 11.7237C201.675 11.4924 202.072 11.3164 202.554 11.1958C203.037 11.0751 203.605 11.0148 204.259 11.0148H205.353ZM211.695 4.41553V16H209.146V4.41553H211.695Z" fill="#C1121F"/>
                        <defs>
                            <clipPath id="clip0_23075_27662">
                                <rect width="169.115" height="34.8113" fill="white" transform="translate(0 3.18945)"/>
                            </clipPath>
                            <clipPath id="clip1_23075_27662">
                                <rect width="169.115" height="34.8113" fill="white" transform="translate(0 3.18945)"/>
                            </clipPath>
                            <clipPath id="clip2_23075_27662">
                                <rect width="169.106" height="34.8113" fill="white" transform="translate(0.00488281 3.18945)"/>
                            </clipPath>
                        </defs>
                    </svg>

                </router-link>
            </div>

            <!-- Right Side - User Info and Actions -->
            <div class="flex items-center space-x-4">
                <!-- Usage and Upgrade -->
                <div class="flex items-center space-x-2 text-sm bg-surface p-2 rounded-md">
                    <span class="text-primary bg-white p-1 rounded-xs">90/100</span>
                    <Button class="text-primary text-sm font-medium hover:text-secondary transition-colors">
                        Upgrade
                    </Button>
                </div>

                <!-- Notifications -->
                <button class="relative p-2 text-foreground hover:text-dark transition-colors">
                    <IconBell class="w-5 h-5"/>
                    <span class="absolute -top-1 -right-1 w-3 h-3 bg-danger rounded-full"></span>
                </button>

                <!-- Shopping Cart -->
                <button class="p-2 text-foreground hover:text-dark transition-colors">
                    <IconShoppingCart class="w-5 h-5"/>
                </button>

                <!-- User Profile -->
                <div class="relative">
                    <div
                        @click="toggleDropdown"
                        class="flex items-center space-x-2 cursor-pointer hover:bg-accent rounded-lg p-2 transition-colors"
                    >
                        <div class="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                            <span class="text-sm font-medium text-dark">{{ userInitial }}</span>
                        </div>
                        <span class="text-sm text-dark font-medium">{{ userName }}</span>
                        <IconChevronDown
                            class="w-4 h-4 text-foreground transition-transform duration-200"
                            :class="{ 'rotate-180': isDropdownOpen }"
                        />
                    </div>

                    <!-- Dropdown Menu -->
                    <div
                        v-if="isDropdownOpen"
                        class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
                    >
                        <button
                            @click="goToSettings"
                            class="w-full flex items-center space-x-3 px-4 py-2 text-sm text-dark hover:bg-accent transition-colors text-left"
                        >
                            <IconSettings class="w-4 h-4 text-foreground"/>
                            <span>Settings</span>
                        </button>
                        <button
                            @click="handleLogout"
                            class="w-full flex items-center space-x-3 px-4 py-2 text-sm text-dark hover:bg-accent transition-colors text-left"
                        >
                            <IconLogout class="w-4 h-4 text-foreground"/>
                            <span>Logout</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </header>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useToast } from 'primevue/usetoast';
import Button from 'primevue/button';
import {
    IconBell, IconShoppingCart, IconSettings, IconChevronDown, IconLogout
} from '@tabler/icons-vue';

const route = useRoute();
const router = useRouter();
const toast = useToast();

// Dropdown state
const isDropdownOpen = ref(false);

const props = defineProps({
    showPageActions: {
        type: Boolean,
        default: false
    },
    userName: {
        type: String,
        default: 'Adidas'
    }
});

const currentLocale = computed(() => {
    return route.params.locale || 'en';
});

const userInitial = computed(() => {
    return props.userName.charAt(0).toUpperCase();
});

// Toggle dropdown
const toggleDropdown = () => {
    isDropdownOpen.value = !isDropdownOpen.value;
};

// Handle logout
const handleLogout = async () => {
    try {
        // Call API logout endpoint
        await fetch('/api/logout', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
            }
        });

        // Clear localStorage regardless of API response
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
        localStorage.removeItem('isAuthenticated');

        // Redirect to login page
        await router.push(`/${currentLocale.value}/login`);

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'You have been logged out successfully',
            life: 3000
        });
    } catch (error) {
        console.error('Logout error:', error);
        // Still clear localStorage and redirect even if API call fails
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
        localStorage.removeItem('isAuthenticated');
        await router.push(`/${currentLocale.value}/login`);
    }
};

// Navigate to settings
const goToSettings = () => {
    router.push(`/${currentLocale.value}/settings`);
    isDropdownOpen.value = false;
};

// Close dropdown when clicking outside
const handleClickOutside = (event) => {
    const dropdown = event.target.closest('.relative');
    if (!dropdown && isDropdownOpen.value) {
        isDropdownOpen.value = false;
    }
};

// Add event listener for clicking outside
onMounted(() => {
    document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped>
/* Additional header-specific styles if needed */
</style>

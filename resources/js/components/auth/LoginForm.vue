<template>
    <div class="p-2">
        <div class="h-screen flex flex-col lg:flex-row flex-nowrap -m-2">
            <div class="bg-surface flex-auto flex flex-col items-center justify-center">
                <div class="-mt-20 lg:-mt-40 px-4">
                    <img src="/images/logo.svg" alt="logo" class="w-20 lg:w-100 mx-auto rounded-full my-auto min-w-[320px]"/>
                    <p class="text-lg lg:text-2xl w-full lg:w-2/3 text-center mx-auto mt-6 lg:mt-10">{{ $t('login.text') }}</p>
                </div>

            </div>
            <div class="w-full lg:w-2/5 h-auto lg:h-full flex items-center justify-center bg-primary px-4 ">
                <div class=" w-[420px] mx-auto px-4 lg:px-0 py-8 lg:py-0 ">
                    <h1 class="font-medium text-2xl lg:text-3xl mb-4 text-surface text-center lg:text-left">{{ $t('login.title') }}</h1>

                    <form @submit.prevent="handleLogin" class="space-y-6">
                        <div class="field">
                            <label for="email"
                                   class="block text-sm font-medium  mb-2 text-surface">{{ $t('login.email') }}<span
                                class="text-danger">*</span></label>
                            <span class="w-full relative">
                                <IconMailFilled class="absolute left-2 top-1/2 -translate-y-1/2 text-foreground"/>
                                <InputText
                                    id="email"
                                    name="email"
                                    v-model="form.email"
                                    type="email"
                                    :placeholder="$t('login.emailPlaceholder')"
                                    class="w-full outline-0 focus:outline-0 focus:ring-0 ps-9 bg-surface pe-2 py-3 lg:py-4 rounded-md text-sm font-medium text-dark"
                                    :class="errors.email ? 'border border-danger focus:border-danger' : 'border-0 focus:border-0'"
                                    required
                                />
                            </span>
                            <small v-if="errors.email" class="text-muted">{{ errors.email }}</small>
                        </div>
                        <div class="field">
                            <label for="password" class="block text-sm font-medium  mb-2 text-surface">
                                {{ $t('login.password') }}<span class="text-danger">*</span>
                            </label>
                            <span class="w-full relative">
                               <IconLockFilled class="absolute left-2 top-1/2 -translate-y-1/2 text-foreground"/>
                                <Password
                                    id="password"
                                    v-model="form.password"
                                    :placeholder="$t('login.passwordPlaceholder')"
                                    :feedback="false"
                                    :fluid="true"
                                    :inputClass="errors.password ? 'w-full border border-danger focus:border-danger outline-0 focus:outline-0 focus:ring-0 ps-9 bg-surface pe-2 py-3 lg:py-4 rounded-md text-sm font-medium text-dark' : 'w-full border-0 focus:border-0 outline-0 focus:outline-0 focus:ring-0 ps-9 bg-surface pe-2 py-3 lg:py-4 rounded-md text-sm font-medium text-dark'"
                                    :toggleMask="false"
                                    class="w-full outline-0 focus:outline-0 focus:ring-0"
                                    required
                                />
                            </span>
                            <small v-if="errors.password" class="text-muted">{{ errors.password }}</small>
                        </div>
                        <Button :type="'submit'" class="bg-surface text-dark rounded w-full px-8 py-3 lg:py-4 cursor-pointer hover:bg-dark hover:text-surface transition-colors">
                            {{ $t('login.signIn') }}
                        </Button>
                    </form>
                    <div class="relative py-3 lg:py-5">
                        <div class="absolute inset-0 flex items-center">
                            <div class="w-full border-t border-surface" ></div>
                        </div>
                        <div class="relative flex justify-center text-sm"><span
                            class="px-3 py-1 lg:px-5 lg:py-2 bg-primary text-surface">{{ $t('or') }}</span></div>
                    </div>
                    <div id="logo" class="flex justify-center space-x-3 lg:space-x-4 pb-4 lg:pb-0">
                        <div class="flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-surface rounded-full cursor-pointer hover:bg-accent transition-colors">
                            <svg class="w-5 h-5 lg:w-6 lg:h-6 text-foreground" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M13.12 0C5.94 0 0 5.94 0 13.12s5.94 13.12 13.12 13.12c7.18 0 13.12-5.94 13.12-13.12S20.3 0 13.12 0zm6.9 17.7c-.7 1.4-2.1 2.4-3.7 2.4H7.7c-1.6 0-3-1-3.7-2.4-.7-1.4-.7-3.1 0-4.5.7-1.4 2.1-2.4 3.7-2.4h8.6c1.6 0 3 1 3.7 2.4.7 1.4.7 3.1 0 4.5z"/>
                            </svg>
                        </div>
                        <div class="flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-surface rounded-full cursor-pointer hover:bg-accent transition-colors">
                            <svg class="w-5 h-5 lg:w-6 lg:h-6 text-foreground" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                            </svg>
                        </div>
                        <div class="flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-surface rounded-full cursor-pointer hover:bg-accent transition-colors">
                            <svg class="w-5 h-5 lg:w-6 lg:h-6 text-foreground" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                            </svg>
                        </div>
                        <div class="flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-surface rounded-full cursor-pointer hover:bg-accent transition-colors">
                            <svg class="w-5 h-5 lg:w-6 lg:h-6 text-foreground" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                            </svg>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    </div>
</template>

<script setup>
import {ref} from 'vue';
import {useRouter, useRoute} from 'vue-router';
import {useToast} from 'primevue/usetoast';
import Card from 'primevue/card';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Button from 'primevue/button';
import {IconMailFilled, IconLockFilled} from '@tabler/icons-vue';

const router = useRouter();
const route = useRoute();
const toast = useToast();

const form = ref({
    email: '',
    password: '',
    remember: false
});

const errors = ref({});
const loading = ref(false);

const handleLogin = async () => {
    loading.value = true;
    errors.value = {};

    // Basic validation
    if (!form.value.email) {
        errors.value.email = 'Email is required';
    }
    if (!form.value.password) {
        errors.value.password = 'Password is required';
    }

    if (Object.keys(errors.value).length > 0) {
        loading.value = false;
        return;
    }

    try {
        // Make API call to login endpoint
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
            },
            body: JSON.stringify({
                email: form.value.email,
                password: form.value.password
            })
        });

        const data = await response.json();

        if (data.success) {
            // Store authentication token and user data
            localStorage.setItem('auth_token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            localStorage.setItem('isAuthenticated', 'true');

            // Get current locale from route
            const currentLocale = route.params.locale || 'en';

            // Successful login - redirect to dashboard with locale
            router.push(`/${currentLocale}`);

            toast.add({
                severity: 'success',
                summary: 'Success',
                detail: data.message || 'Welcome back!',
                life: 3000
            });
        } else {
            // Handle API error response
            errors.value.email = data.message || 'Invalid credentials';
            errors.value.password = data.message || 'Invalid credentials';
        }
    } catch (error) {
        console.error('Login error:', error);
        errors.value.general = 'Login failed. Please check your connection and try again.';
    } finally {
        loading.value = false;
    }
};
</script>

<style scoped>
.field {
    margin-bottom: 1.5rem;
}

.p-password {
    width: 100%;
}

.p-password input {
    width: 100%;
}
</style>

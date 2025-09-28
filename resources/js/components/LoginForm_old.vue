<template>
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-500 to-primary-700">
        <div class="max-w-md w-full">
            <Card class="p-6 shadow-xl bg-white rounded-xl backdrop-blur-lg bg-opacity-95">
                <template #header>
                    <div class="text-center py-4">
                        <div class="flex justify-content-end mb-3">
                            <LanguageSwitcher />
                        </div>
                        <i class="pi pi-user text-6xl text-primary mb-3"></i>
                        <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ $t('login.welcome') }}</h1>
                        <p class="text-gray-600">{{ $t('login.subtitle') }}</p>
                    </div>
                </template>

                <template #content>
                    <form @submit.prevent="handleLogin" class="space-y-6">
                        <div class="field">
                            <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
                                {{ $t('login.email') }}
                            </label>
                            <span class="p-input-icon-left w-full">
                                <i class="pi pi-envelope"></i>
                                <InputText
                                    id="email"
                                    v-model="form.email"
                                    type="email"
                                    :placeholder="$t('login.emailPlaceholder')"
                                    class="w-full"
                                    :class="{ 'p-invalid': errors.email }"
                                    required
                                />
                            </span>
                            <small v-if="errors.email" class="p-error">{{ errors.email }}</small>
                        </div>

                        <div class="field">
                            <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
                                {{ $t('login.password') }}
                            </label>
                            <span class="p-input-icon-left w-full">
                                <i class="pi pi-lock"></i>
                                <Password
                                    id="password"
                                    v-model="form.password"
                                    :placeholder="$t('login.passwordPlaceholder')"
                                    :feedback="false"
                                    :toggleMask="true"
                                    class="w-full"
                                    :class="{ 'p-invalid': errors.password }"
                                    required
                                />
                            </span>
                            <small v-if="errors.password" class="p-error">{{ errors.password }}</small>
                        </div>

                        <div class="flex align-items-center justify-content-between">
                            <div class="flex align-items-center">
                                <Checkbox
                                    v-model="form.remember"
                                    :binary="true"
                                    inputId="remember"
                                />
                                <label for="remember" class="ml-2 text-sm text-gray-600">
                                    {{ $t('login.rememberMe') }}
                                </label>
                            </div>
                            <router-link
                                to="/forgot-password"
                                class="text-sm text-primary hover:text-primary-600"
                            >
                                Forgot password?
                            </router-link>
                        </div>

                        <Button
                            type="submit"
                            :label="$t('login.signIn')"
                            icon="pi pi-sign-in"
                            class="w-full"
                            :loading="loading"
                            :disabled="loading"
                        />
                    </form>

                    <!-- Demo credentials info -->
                    <div class="mt-6 p-3 bg-blue-50 border-round">
                        <div class="text-center">
                            <p class="text-sm text-blue-700 mb-2">
                                <i class="pi pi-info-circle mr-1"></i>
                                Demo Credentials
                            </p>
                            <p class="text-xs text-blue-600">
                                Email: admin@crm.com | Password: password
                            </p>
                        </div>
                    </div>
                </template>

                <template #footer>
                    <div class="text-center">
                        <p class="text-sm text-gray-600">
                            Don't have an account?
                            <router-link to="/register" class="text-primary hover:text-primary-600 font-medium">
                                Sign up here
                            </router-link>
                        </p>
                    </div>
                </template>
            </Card>
        </div>
    </div>
</template>

<script>
import Card from 'primevue/card';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Button from 'primevue/button';
import Checkbox from 'primevue/checkbox';
import LanguageSwitcher from './LanguageSwitcher.vue';

export default {
    name: 'LoginForm',
    components: {
        Card,
        InputText,
        Password,
        Button,
        Checkbox,
        LanguageSwitcher
    },
    data() {
        return {
            form: {
                email: '',
                password: '',
                remember: false
            },
            errors: {},
            loading: false
        }
    },
    methods: {
        async handleLogin() {
            this.loading = true;
            this.errors = {};

            // Basic validation
            if (!this.form.email) {
                this.errors.email = 'Email is required';
            }
            if (!this.form.password) {
                this.errors.password = 'Password is required';
            }

            if (Object.keys(this.errors).length > 0) {
                this.loading = false;
                return;
            }

            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1500));

                // Demo login - check credentials
                if (this.form.email === 'admin@crm.com' && this.form.password === 'password') {
                    // Get current locale from route
                    const currentLocale = this.$route.params.locale || 'en';

                    // Successful login - redirect to dashboard with locale
                    this.$router.push(`/${currentLocale}`);

                    // You would typically store auth token here
                    localStorage.setItem('isAuthenticated', 'true');

                    this.$toast.add({
                        severity: 'success',
                        summary: 'Success',
                        detail: 'Welcome back!',
                        life: 3000
                    });
                } else {
                    this.errors.email = 'Invalid credentials';
                    this.errors.password = 'Invalid credentials';
                }
            } catch (error) {
                this.errors.general = 'Login failed. Please try again.';
            } finally {
                this.loading = false;
            }
        }
    }
}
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

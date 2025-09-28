<template>
    <div class="flex align-items-center gap-2">
        <label class="text-sm font-medium text-gray-700">{{ $t('common.language') }}:</label>
        <Dropdown
            v-model="selectedLocale"
            :options="availableLocales"
            optionLabel="name"
            optionValue="code"
            @change="changeLocale"
            class="w-8rem"
        >
            <template #value="slotProps">
                <div v-if="slotProps.value" class="flex align-items-center">
                    <span class="mr-2">{{ availableLocales.find(l => l.code === slotProps.value)?.flag }}</span>
                    <span>{{ availableLocales.find(l => l.code === slotProps.value)?.name }}</span>
                </div>
            </template>
            <template #option="slotProps">
                <div class="flex align-items-center">
                    <span class="mr-2">{{ slotProps.option.flag }}</span>
                    <span>{{ slotProps.option.name }}</span>
                </div>
            </template>
        </Dropdown>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import Dropdown from 'primevue/dropdown';
import { availableLocales, setLocale } from '../locales/index.js';

const { locale } = useI18n();
const router = useRouter();

const selectedLocale = ref(locale.value);

const changeLocale = () => {
    if (setLocale(selectedLocale.value, router)) {
        locale.value = selectedLocale.value;
    }
};

// Watch for locale changes
watch(locale, (newLocale) => {
    selectedLocale.value = newLocale;
});
</script>
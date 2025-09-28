<template>
    <div class="max-w-4xl mx-auto p-6">
        <div class="bg-white rounded-lg shadow-lg">
            <div class="bg-blue-500 text-white px-6 py-4 rounded-t-lg">
                <h2 class="text-xl font-semibold">CRM Example Component</h2>
            </div>
            <div class="p-6">
                <p class="text-gray-700 mb-4">Welcome to your new CRM system!</p>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div class="bg-blue-50 p-4 rounded-lg">
                        <h3 class="font-semibold text-blue-800">Laravel {{ laravel_version }}</h3>
                        <p class="text-sm text-gray-600">Backend Framework</p>
                    </div>
                    <div class="bg-green-50 p-4 rounded-lg">
                        <h3 class="font-semibold text-green-800">Vue.js {{ vue_version }}</h3>
                        <p class="text-sm text-gray-600">Frontend Framework</p>
                    </div>
                    <div class="bg-purple-50 p-4 rounded-lg">
                        <h3 class="font-semibold text-purple-800">Tailwind CSS</h3>
                        <p class="text-sm text-gray-600">Styling Framework</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            laravel_version: '12.x',
            vue_version: '3.x'
        }
    },
    mounted() {
        console.log('CRM Component mounted.')
    }
}
</script>

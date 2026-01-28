<script setup>

import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';

import { useToast } from 'vue-toastification';
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';

import { ref } from 'vue';
const email = ref('');
const password = ref('');

const toast = useToast();
const authStore = useAuthStore();
const router = useRouter();

const handleLogin = async () => {
    try {
        await authStore.login({ email: email.value, password: password.value });
        toast.success('Login successful!');
        router.push({ name: 'Dashboard' });
    } catch (err) {
        toast.error('Login failed. Please check your credentials.');
    }
};

</script>

<template>
    <Header />
    <div class="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

        <!-- Title -->
        <h2 class="text-2xl font-bold text-center mb-6">
            Welcome Back
        </h2>

        <!-- Form -->
        <form @submit.prevent="handleLogin" class="space-y-4">

            <!-- Email -->
            <div>
                <label class="block text-sm font-medium text-gray-700">
                    Email Address
                </label>
                <input type="email" id="email" v-model="email"
                    class="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
            </div>

            <!-- Password -->
            <div>
                <label class="block text-sm font-medium text-gray-700">
                    Password
                </label>
                <input type="password" id="password" v-model="password"
                    class="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
            </div>

            <!-- Remember + Forgot -->
            <div class="flex items-center justify-between text-sm">

                <label class="flex items-center">
                    <input type="checkbox"
                        class="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500">
                    <span class="ml-2 text-gray-600">Remember me</span>
                </label>

                <a href="#" class="text-blue-600 hover:underline">
                    Forgot password?
                </a>

            </div>

            <!-- Submit -->
            <button type="submit"
                class="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">

                Login
            </button>

        </form>

        <!-- Register Link -->
        <p class="text-center text-sm text-gray-600 mt-4">
            Don't have an account?
            <a href="register.html" class="text-blue-600 hover:underline">
                Register
            </a>
        </p>

    </div>
    </div>
    <Footer />
</template>
    

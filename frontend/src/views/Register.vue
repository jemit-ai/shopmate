<script setup lang="ts">
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
import { useToast } from 'vue-toastification';
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';
import api from '../services/api';
import { ref } from 'vue';

const name = ref('');
const email = ref('');
const password = ref('');
const password_confirmation = ref('');
const terms = ref(false);
const loading = ref(false);
const error = ref(null);


const name_error= false;
const email_error = false;
const password_error = false;
const password_confirmation_error = false;
const terms_error = false;

const toast = useToast();
const authStore = useAuthStore();
const router = useRouter();

const validateEmail = (email) => {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email);
};

const submitForm = async () => {

    if (!name.value) {
        toast.error('Name is required');
        return;
    }
    if (!email.value) {
        toast.error('Email is required');
        return;
    }
    if (!validateEmail(email.value)) {
        toast.error('Invalid email format');
        return;
    }
    if (!password.value) {
        toast.error('Password is required');
        return;
    }
    if (password.value !== password_confirmation.value) {
        toast.error('Passwords do not match');
        return;
    }
    if (!terms.value) {
        toast.error('You must agree to the terms and conditions');
        return;
    }

    // Additional client-side validation
    if (password.value.length < 8) {
        toast.error('Password must be at least 8 characters');
        return;
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(password.value)) {
        toast.error('Password must contain uppercase, lowercase, number, and special character (@$!%*?&)');
        return;
    }

    try {

        authStore.register({
            name: name.value,
            email: email.value,
            password: password.value,
            password_confirmation: password_confirmation.value
        });

        toast.success('Registration successful! Please login.');

        // Reset form
        name.value = '';
        email.value = '';
        password.value = '';
        password_confirmation.value = '';
        terms.value = false;

        router.push('/dashboard');

    } catch (err) {

        console.error('Registration error:', err);
        
        if (err.code === 'ERR_NETWORK') {
            toast.error('Network error: Cannot connect to server. Make sure the backend is running.');
        } else if (err.response?.data?.errors) {
            // Handle validation errors
            const errors = err.response.data.errors;
            Object.keys(errors).forEach(field => {
                if (Array.isArray(errors[field])) {
                    errors[field].forEach(msg => toast.error(msg));
                }
            });
        } else {
            error.value = err.response?.data?.message || 'An error occurred during registration';
            toast.error(error.value);
        }

    } finally {

        loading.value = false;

    } 



};

</script>

<template>
    <Header />
    <div class="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

        <!-- Title -->
        <h2 class="text-2xl font-bold text-center mb-6">
            Create Account
        </h2>

        <!-- Form -->
        <form @submit.prevent="submitForm"  class="space-y-4">

            <!-- Name -->
            <div>
                <label class="block text-sm font-medium text-gray-700">
                    Full Name
                </label>
                <input type="text" v-model="name" id="name" 
                    class="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
            </div>

            <!-- Email -->
            <div>
                <label class="block text-sm font-medium text-gray-700">
                    Email Address
                </label>
                <input type="text" v-model="email" id="email" 
                    class="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
            </div>

            <!-- Password -->
            <div>
                <label class="block text-sm font-medium text-gray-700">
                    Password
                </label>
                <input type="password" v-model="password" id="password" 
                    class="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
            </div>

            <!-- Confirm Password -->
            <div>
                <label class="block text-sm font-medium text-gray-700">
                    Confirm Password
                </label>
                <input type="password" v-model="password_confirmation" id="password_confirmation" 
                    class="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
            </div>

            <!-- Terms -->
            <div class="flex items-center">
                <input type="checkbox" v-model="terms" id="terms" 
                    class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">

                <label class="ml-2 text-sm text-gray-600">
                    I agree to the
                    <a href="#" class="text-blue-600 hover:underline">
                        Terms & Conditions
                    </a>
                </label>
            </div>

            <!-- Submit -->
            <button type="submit"
                class="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">

                Register
            </button>

        </form>

        <!-- Login Link -->
        <p class="text-center text-sm text-gray-600 mt-4">
            Already have an account?
            <a href="#" class="text-blue-600 hover:underline">
                Login
            </a>
        </p>

        </div>
    </div>
    <Footer />
</template>
<script setup>
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
import { useAuthStore } from '../stores/auth';

import api from '../services/api';

const authStore = useAuthStore();


console.log(authStore.user);
console.log(authStore.token);
console.log(authStore.isAuthenticated);

</script>
<template>
    <Header />
    
    <div class="dashboard" style="padding: 40px 20px; text-align: center;">
        <h1 style="font-size: 2.5em; margin-bottom: 20px;">Welcome to the Dashboard</h1>
        <p style="font-size: 1.1em; color: #666; max-width: 600px; margin: 0 auto;">
            This is your main dashboard where you can view your activities and statistics.
        </p>
    </div>

    <Footer />
</template>
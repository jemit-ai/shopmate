<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Logo/Brand -->
      <div class="text-center mb-8">
        <router-link to="/" class="inline-block">
          <h1 class="text-4xl font-bold text-white mb-2">YourStore</h1>
          <p class="text-indigo-100">Welcome back!</p>
        </router-link>
      </div>

      <!-- Main Content (Login/Register Form) -->
      <div class="bg-white rounded-2xl shadow-2xl p-8">
        <router-view />
      </div>

      <!-- Footer Links -->
      <div class="text-center mt-6">
        <router-link to="/" class="text-white hover:text-indigo-100 transition-colors text-sm">
          ← Back to Home
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
// This layout is used for authentication pages (Login, Register)
// It provides a centered card design with a gradient background
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Navbar -->
    <nav class="bg-white shadow-md sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex items-center">
            <router-link to="/" class="text-2xl font-bold text-indigo-600">
              YourStore
            </router-link>
          </div>

          <!-- Navigation Links -->
          <div class="hidden md:flex items-center space-x-8">
            <router-link 
              to="/" 
              class="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
              active-class="text-indigo-600"
            >
              Home
            </router-link>
            <router-link 
              to="/products" 
              class="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
              active-class="text-indigo-600"
            >
              Products
            </router-link>
            <router-link 
              to="/contact" 
              class="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
              active-class="text-indigo-600"
            >
              Contact
            </router-link>
          </div>

          <!-- Right Side Actions -->
          <div class="flex items-center space-x-4">
            <!-- Cart -->
            <router-link 
              to="/cart" 
              class="relative text-gray-700 hover:text-indigo-600 transition-colors"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span v-if="cartCount > 0" class="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {{ cartCount }}
              </span>
            </router-link>

            <!-- User Menu -->
            <div v-if="isAuthenticated" class="flex items-center space-x-3">
              <router-link 
                to="/dashboard" 
                class="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
              >
                Dashboard
              </router-link>
              <button 
                @click="logout" 
                class="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
            <div v-else class="flex items-center space-x-3">
              <router-link 
                to="/login" 
                class="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
              >
                Login
              </router-link>
              <router-link 
                to="/register" 
                class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Sign Up
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="min-h-[calc(100vh-16rem)]">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white mt-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <!-- Company Info -->
          <div>
            <h3 class="text-xl font-bold mb-4">YourStore</h3>
            <p class="text-gray-400">Your one-stop shop for all your needs.</p>
          </div>

          <!-- Quick Links -->
          <div>
            <h4 class="font-semibold mb-4">Quick Links</h4>
            <ul class="space-y-2">
              <li><router-link to="/" class="text-gray-400 hover:text-white transition-colors">Home</router-link></li>
              <li><router-link to="/products" class="text-gray-400 hover:text-white transition-colors">Products</router-link></li>
              <li><router-link to="/contact" class="text-gray-400 hover:text-white transition-colors">Contact</router-link></li>
            </ul>
          </div>

          <!-- Customer Service -->
          <div>
            <h4 class="font-semibold mb-4">Customer Service</h4>
            <ul class="space-y-2">
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Shipping Info</a></li>
            </ul>
          </div>

          <!-- Contact -->
          <div>
            <h4 class="font-semibold mb-4">Contact Us</h4>
            <ul class="space-y-2 text-gray-400">
              <li>Email: support@yourstore.com</li>
              <li>Phone: (123) 456-7890</li>
            </ul>
          </div>
        </div>

        <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {{ new Date().getFullYear() }} YourStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const isAuthenticated = computed(() => authStore.isAuthenticated)
const cartCount = computed(() => cartStore.cart?.length || 0)

function logout() {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="font-sans">
    <!-- Placeholder for Fixed Header Layout Shift -->
    <div class="h-32 hidden lg:block"></div> <!-- TopBar (40px) + Header (80px) approx -->
    <div class="h-20 block lg:hidden"></div> 

    <!-- Wrapper for Fixed Behavior -->
    <div class="fixed top-0 w-full z-50 transition-all duration-300">
        <!-- Top Bar (Hides on Scroll) -->
    

        <!-- Main Header -->
        <header 
            class="bg-white border-b border-gray-100 shadow-sm backdrop-blur-xl bg-opacity-95 transition-all duration-500 ease-in-out"
            :class="[
                isScrolled ? 'shadow-lg py-2' : 'py-0', 
                // Floating Effect when Scrolled
                isScrolled && 'lg:w-[95%] lg:mx-auto lg:rounded-2xl lg:top-4 lg:border-none'
            ]"
        >
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-20 gap-4 md:gap-8 transition-all duration-300" :class="isScrolled ? 'h-16' : 'h-20'">
            
            <!-- Logo -->
            <router-link to="/" class="flex-shrink-0 flex items-center gap-2 group">
                <div class="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:bg-indigo-700 group-hover:scale-105 transition-all shadow-lg shadow-indigo-200">
                S
                </div>
                <span class="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700 tracking-tight hidden lg:block">
                ShopMate
                </span>
            </router-link>

            <!-- Search Bar (Desktop) -->
            <div class="hidden md:flex flex-1 max-w-3xl transition-all duration-300" :class="isScrolled ? 'transform scale-95 origin-center' : ''">
                <div class="relative flex w-full border border-gray-200 rounded-full bg-gray-50 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 overflow-hidden transition-all shadow-sm hover:shadow-md">
                    <!-- Dropdown -->
                    <div class="relative border-r border-gray-200 bg-gray-100/50 hover:bg-gray-100 transition-colors group">
                        <select
                            v-model="searchCategory"
                            class="h-full pl-5 pr-10 py-2.5 bg-transparent border-none text-gray-700 focus:ring-0 text-sm font-medium cursor-pointer appearance-none outline-none z-10 relative"
                        >
                            <option value="products">Products</option>
                            <option value="stores">Stores</option>
                        </select>
                        <!-- Chevron Icon -->
                        <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400 group-hover:text-gray-600 transition-colors">
                            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                        </div>
                    </div>

                    <!-- Input -->
                    <input
                        type="text"
                        v-model="searchQuery"
                        :placeholder="searchPlaceholder"
                        class="flex-1 w-full px-5 py-2.5 bg-transparent text-gray-900 placeholder-gray-400 border-none outline-none focus:ring-0 text-sm"
                        @keyup.enter="handleSearch"
                    />

                    <!-- Search Button -->
                    <button
                        @click="handleSearch"
                        class="px-6 bg-indigo-600 hover:bg-indigo-700 text-white transition-colors flex items-center justify-center group"
                    >
                        <svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    </button>
                </div>
            </div>

            <!-- Desktop Navigation Link (Compact) -->
            <nav class="hidden xl:flex items-center space-x-8">
                <router-link to="/" class="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors relative group">
                    Home
                    <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all group-hover:w-full"></span>
                </router-link>
                <router-link to="/products" class="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors relative group">
                    Products
                    <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all group-hover:w-full"></span>
                </router-link>
                <router-link to="/contact" class="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors relative group">
                    Contact
                    <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all group-hover:w-full"></span>
                </router-link>
            </nav>

            <!-- Action Icons -->
            <div class="flex items-center space-x-2 sm:space-x-5">
                <!-- Search Toggle (Mobile) -->
                <button class="md:hidden text-gray-500 hover:text-indigo-600 p-2 rounded-full hover:bg-gray-100 transition-all" @click="isMobileSearchOpen = !isMobileSearchOpen">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </button>

                <!-- Wishlist -->
                <button class="hidden lg:flex flex-col items-center justify-center text-gray-500 hover:text-indigo-600 transition-colors group">
                <div class="relative p-1">
                    <svg class="w-6 h-6 group-hover:fill-current transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                </div>
                </button>

                <!-- Cart -->
                <router-link to="/cart" class="text-gray-500 hover:text-indigo-600 transition-colors relative group flex flex-col items-center">
                <div class="relative p-1">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                    <span class="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full group-hover:bg-indigo-700 transition-all shadow-sm ring-2 ring-white transform group-hover:scale-110">
                        3
                    </span>
                </div>
                </router-link>
                
                <!-- User Menu -->
                <div class="hidden lg:flex relative">
                    <button @click="isProfileMenuOpen = !isProfileMenuOpen" class="text-gray-500 hover:text-indigo-600 transition-colors p-1 focus:outline-none">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                    </button>
                    
                    <!-- Profile Dropdown Menu -->
                    <transition enter-active-class="transition duration-100 ease-out" enter-from-class="opacity-0 -translate-y-1" enter-to-class="opacity-100 translate-y-0" leave-active-class="transition duration-100 ease-in" leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-1">
                        <div v-if="isProfileMenuOpen" class="absolute right-0 mt-12 w-48 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50">
                            <div v-if="authStore.isAuthenticated" class="space-y-0">
                                <!-- User Info -->
                                <div class="px-4 py-3 border-b border-gray-100">
                                    <p class="text-sm font-medium text-gray-900">{{ authStore.user?.name || 'User' }}</p>
                                    <p class="text-xs text-gray-500">{{ authStore.user?.email || 'user@example.com' }}</p>
                                </div>
                                
                                <!-- Profile Link -->
                                <router-link to="/dashboard" @click="isProfileMenuOpen = false" class="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                                    <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    My Profile
                                </router-link>
                                
                                <!-- Logout Button -->
                                <button @click="handleLogout" class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-100">
                                    <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                                    Logout
                                </button>
                            </div>
                            <div v-else class="space-y-0">
                                <!-- Login/Register when not authenticated -->
                                <router-link to="/login" @click="isProfileMenuOpen = false" class="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                                    Sign In
                                </router-link>
                                <router-link to="/register" @click="isProfileMenuOpen = false" class="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors border-t border-gray-100">
                                    Create Account
                                </router-link>
                            </div>
                        </div>
                    </transition>

                </div>

                <!-- Mobile Menu Button -->
                <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="xl:hidden text-gray-500 hover:text-gray-900 focus:outline-none p-2 rounded-lg hover:bg-gray-100">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                    <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
                </button>
            </div>
            </div>

            <!-- Mobile Search Bar (Expandable) -->
            <transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-2" enter-to-class="opacity-100 translate-y-0" leave-active-class="transition duration-150 ease-in" leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-2">
                <div v-if="isMobileSearchOpen" class="md:hidden pb-4">
                    <div class="relative flex w-full border border-gray-200 rounded-lg bg-gray-50 overflow-hidden shadow-sm">
                        <div class="relative border-r border-gray-200 bg-gray-100">
                            <select v-model="searchCategory" class="h-full pl-3 pr-8 py-3 bg-transparent border-none text-xs font-medium focus:ring-0 appearance-none outline-none text-gray-700">
                                <option value="products">Prod</option>
                                <option value="stores">Store</option>
                            </select>
                            <div class="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none text-gray-500">
                                <svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                            </div>
                        </div>
                        <input type="text" v-model="searchQuery" class="flex-1 w-full px-4 py-3 bg-transparent text-sm focus:outline-none placeholder-gray-400" :placeholder="searchPlaceholder">
                        <button @click="handleSearch" class="px-4 bg-indigo-600 text-white">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </button>
                    </div>
                </div>
            </transition>
        </div>

        <!-- Mobile Menu -->
        <transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-2" enter-to-class="opacity-100 translate-y-0" leave-active-class="transition duration-150 ease-in" leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-2">
            <div v-if="isMobileMenuOpen" class="xl:hidden bg-white border-t border-gray-100 absolute w-full left-0 z-40 shadow-lg top-full">
            <div class="px-4 pt-2 pb-6 space-y-1">
                <router-link to="/" class="block px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-all">Home</router-link>
                <router-link to="/products" class="block px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-all">Products</router-link>
                <router-link to="/cart" class="block px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-all">Cart</router-link>
                <router-link to="/checkout" class="block px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-all">Checkout</router-link>
                <router-link to="/contact" class="block px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-all">Contact</router-link>
                
                <div class="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-4 text-center">
                    <router-link to="/login" class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors">Sign In</router-link>
                    <router-link to="/register" class="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors">Register</router-link>
                </div>
            </div>
            </div>
        </transition>
        </header>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'
import { watch } from 'vue'



const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

//console.log('Cart Store:', cartStore);
const cartCount = computed(() => cartStore.cartCount)
//console.log('Cart Count:', cartCount.value);

watch(cartCount, (newVal) => {
  //console.log('Updated Cart Count:', newVal)
})


const isMobileMenuOpen = ref(true)
const isMobileSearchOpen = ref(true)
const isProfileMenuOpen = ref(true)
const searchCategory = ref('products')
const searchQuery = ref('')
const isScrolled = ref(true)


const searchPlaceholder = computed(() => {
    return searchCategory.value === 'products' 
        ? 'Search 10,000+ products...' 
        : 'Find your favorite store...'
})

const handleSearch = () => {
    if (!searchQuery.value) return;
    console.log(`Searching for "${searchQuery.value}" under category: ${searchCategory.value}`);
    // Implement actual search routing or API call here
}

const handleLogout = async () => {
    await authStore.logout()
    isProfileMenuOpen.value = false
    router.push({ name: 'Home' })
}

// Scroll Handler
const handleScroll = () => {
    isScrolled.value = window.scrollY > 30 // Threshold for triggering "float" state
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})

</script>
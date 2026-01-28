<template>

    <router-link to="/cart"
        class="text-gray-500 hover:text-indigo-600 transition-colors relative group flex flex-col items-center">
        <div class="relative p-1">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
            </svg>
            <span
                class="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg shadow-indigo-200 transition-transform transform group-hover:scale-110">
            </span>
        </div>
    </router-link>

</template>

<!--script setup>

import { useCartStore } from '@/stores/cart' 
import { computed } from 'vue'

const cartStore = useCartStore()
const cartCount = computed(() => cartStore.cartCount)

</script-->
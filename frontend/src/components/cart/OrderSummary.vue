<template>
 <section class="mt-10 lg:mt-0 lg:col-span-5">
    <div class="bg-white rounded-3xl shadow-xl shadow-indigo-100/50 border border-gray-100 p-8 sticky top-28">

      <!-- Title -->
      <h2 class="text-2xl font-bold text-gray-900 mb-8">Summary</h2>

      <!-- Price Details -->
      <div class="space-y-6">

        <!-- Subtotal -->
        <div class="flex items-center justify-between">
          <p class="text-gray-500">Subtotal</p>
          <p class="text-lg font-bold text-gray-900">${{ cartTotal }}</p>
        </div>

        <!-- Shipping -->
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2 group cursor-help">
            <p class="text-gray-500">Shipping Estimate</p>

            <svg class="h-4 w-4 text-gray-300 group-hover:text-indigo-400 transition-colors" fill="none"
              stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          <p class="text-lg font-bold text-gray-900">$</p>
        </div>

        <!-- Total -->
        <div class="pt-6 border-t border-gray-100">
          <div class="flex items-center justify-between">
            <p class="text-xl font-bold text-gray-900">Total</p>
            <p class="text-3xl font-black text-indigo-600">${{ mainTotal }}</p>
          </div>
        </div>

      </div>

      <!-- Checkout Button -->
      <a href="/checkout"
        class="mt-8 block w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-5 rounded-2xl font-bold text-lg shadow-lg shadow-indigo-200 hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all duration-300">
        Proceed to Checkout
      </a>

      <!-- Trust Badges -->
      <div class="mt-8 grid grid-cols-2 gap-4 text-center">

        <!-- Secure Payment -->
        <div class="p-3 bg-gray-50 rounded-xl border border-gray-100">
          <div
            class="w-8 h-8 bg-white rounded-lg flex items-center justify-center mx-auto mb-2 text-indigo-600 shadow-sm">

            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>

          </div>

          <p class="text-[10px] uppercase font-black text-gray-400 tracking-wider">
            Secure Payment
          </p>
        </div>

        <!-- Free Returns -->
        <div class="p-3 bg-gray-50 rounded-xl border border-gray-100">
          <div
            class="w-8 h-8 bg-white rounded-lg flex items-center justify-center mx-auto mb-2 text-indigo-600 shadow-sm">

            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>

          </div>

          <p class="text-[10px] uppercase font-black text-gray-400 tracking-wider">
            Free Returns
          </p>
        </div>

      </div>

    </div>
 </section>
</template>

<script setup>

import { ref, onMounted } from 'vue'
import { useCartStore } from '../../stores/cart'


const subtotal = ref();
const shipping = ref(0);

let cartTotal = ref();
let mainTotal = ref();
let loading = ref(false);
let error = ref(null);


const cartStore = useCartStore()

onMounted( async () => {

    try {
        await cartStore.getCart();
        
        // Log to see the actual structure
        // console.log('Cart structure:', cartStore.cart);
        
        // Adjust based on actual API response structure
        cartItems.value = Array.isArray(cartStore.cart) 
            ? cartStore.cart 
            : cartStore.cart.data || [];
            
    } catch (error) {
        console.error('Error fetching cart items:', error);
    }

});



</script>

<script setup>
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
import { ref, onMounted } from 'vue';
import { useCartStore } from '../stores/cart';

const cartStore = useCartStore();

onMounted(() => {
    cartStore.getCart();
});
//const cartItems = ref([]);

//const subtotal = ref(0);
//const shipping = ref(0);
//const total = ref(0);

const cartItems = ref([
  {
    id: 1,
    name: 'Premium Cotton Tee',
    price: 32.00,
    color: 'Black',
    size: 'Large',
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 2,
    name: 'Minimalist Hoodie',
    price: 64.00,
    color: 'Grey',
    size: 'Medium',
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=200'
  }
]);

const subtotal = 96.00;
const shipping = 5.00;
const total = subtotal + shipping;
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <Header />
    
    <main class="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-4xl font-extrabold text-gray-900 mb-10 tracking-tight">Shopping Bag</h1>

        <div class="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
          
          <!-- Cart Items -->
          <section class="lg:col-span-7 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <ul role="list" class="divide-y divide-gray-100">
              <li v-for="item in cartItems" :key="item.id" class="flex p-6 sm:p-8 hover:bg-gray-50/50 transition-colors">
                <div class="flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32 bg-gray-100 rounded-2xl overflow-hidden shadow-inner">
                  <img :src="item.image" :alt="item.name" class="w-full h-full object-cover">
                </div>

                <div class="ml-6 flex-1 flex flex-col">
                  <div class="flex justify-between">
                    <div>
                      <h3 class="text-lg font-bold text-gray-900 hover:text-indigo-600 transition-colors cursor-pointer">
                        {{ item.name }}
                      </h3>
                      <div class="mt-1 flex items-center text-sm text-gray-500 gap-3">
                        <span class="flex items-center gap-1.5">
                          <span class="w-3 h-3 rounded-full" :class="item.color === 'Black' ? 'bg-black' : 'bg-gray-400'"></span>
                          {{ item.color }}
                        </span>
                        <span class="w-px h-3 bg-gray-200"></span>
                        <span>Size: {{ item.size }}</span>
                      </div>
                    </div>
                    <p class="text-lg font-bold text-gray-900">${{ item.price.toFixed(2) }}</p>
                  </div>

                  <div class="mt-auto flex items-center justify-between">
                    <div class="flex items-center bg-gray-100 rounded-xl p-1">
                      <select v-model="item.quantity" class="bg-transparent border-none text-sm font-bold text-gray-700 focus:ring-0 py-1 pl-3 pr-8 cursor-pointer rounded-lg hover:bg-white transition-colors">
                        <option v-for="n in 10" :key="n" :value="n">{{ n }}</option>
                      </select>
                    </div>

                    <button type="button" class="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-xl">
                      <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </li>
            </ul>
          </section>

          <!-- Order Summary -->
          <section class="mt-10 lg:mt-0 lg:col-span-5">
            <div class="bg-white rounded-3xl shadow-xl shadow-indigo-100/50 border border-gray-100 p-8 sticky top-28">
              <h2 class="text-2xl font-bold text-gray-900 mb-8">Summary</h2>

              <div class="space-y-6">
                <div class="flex items-center justify-between">
                  <p class="text-gray-500">Subtotal</p>
                  <p class="text-lg font-bold text-gray-900">${{ subtotal.toFixed(2) }}</p>
                </div>
                
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2 group cursor-help">
                    <p class="text-gray-500">Shipping Estimate</p>
                    <svg class="h-4 w-4 text-gray-300 group-hover:text-indigo-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p class="text-lg font-bold text-gray-900">${{ shipping.toFixed(2) }}</p>
                </div>

                <div class="pt-6 border-t border-gray-100">
                  <div class="flex items-center justify-between">
                    <p class="text-xl font-bold text-gray-900">Total</p>
                    <p class="text-3xl font-black text-indigo-600">${{ total.toFixed(2) }}</p>
                  </div>
                </div>
              </div>

              <router-link to="/checkout" class="mt-8 block w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-5 rounded-2xl font-bold text-lg shadow-lg shadow-indigo-200 hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all duration-300">
                Proceed to Checkout
              </router-link>

              <!-- Trust Badges -->
              <div class="mt-8 grid grid-cols-2 gap-4 text-center">
                <div class="p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <div class="w-8 h-8 bg-white rounded-lg flex items-center justify-center mx-auto mb-2 text-indigo-600 shadow-sm">
                    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24 shadow-sm">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <p class="text-[10px] uppercase font-black text-gray-400 tracking-wider">Secure Payment</p>
                </div>
                <div class="p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <div class="w-8 h-8 bg-white rounded-lg flex items-center justify-center mx-auto mb-2 text-indigo-600 shadow-sm">
                    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <p class="text-[10px] uppercase font-black text-gray-400 tracking-wider">Free Returns</p>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </main>

    <Footer />
  </div>
</template>
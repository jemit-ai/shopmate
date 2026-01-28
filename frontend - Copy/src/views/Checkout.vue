<script setup>
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
import { ref } from 'vue';

const checkoutForm = ref({
  email: '',
  firstName: '',
  lastName: '',
  address: '',
  city: '',
  postalCode: '',
  paymentMethod: 'credit-card',
  cardNumber: '',
  expiry: '',
  cvc: ''
});

const summaryItems = [
  { name: 'Premium Cotton Tee', price: 32.00, details: 'Black, Large', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=100' },
  { name: 'Minimalist Hoodie', price: 64.00, details: 'Grey, Medium', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=100' }
];

const subtotal = 96.00;
const shipping = 5.00;
const total = subtotal + shipping;
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <Header />
    
    <main class="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="max-w-6xl mx-auto">
        <h1 class="text-4xl font-extrabold text-gray-900 mb-10 tracking-tight">Checkout</h1>

        <form @submit.prevent class="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
          <div class="space-y-12">
            <!-- Contact Info -->
            <section class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div class="flex items-center gap-3 mb-8">
                <div class="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold">1</div>
                <h2 class="text-2xl font-bold text-gray-900">Contact Details</h2>
              </div>
              <div class="space-y-4">
                <label class="block">
                  <span class="text-sm font-bold text-gray-700 ml-1">Email Address</span>
                  <input type="email" v-model="checkoutForm.email" class="mt-2 block w-full px-5 py-4 bg-gray-50 border-transparent focus:bg-white focus:ring-4 focus:ring-indigo-50/50 focus:border-indigo-500 rounded-2xl transition-all outline-none text-gray-900" placeholder="alex@example.com">
                </label>
              </div>
            </section>

            <!-- Shipping Info -->
            <section class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div class="flex items-center gap-3 mb-8">
                <div class="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold">2</div>
                <h2 class="text-2xl font-bold text-gray-900">Shipping Address</h2>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <label class="block">
                  <span class="text-sm font-bold text-gray-700 ml-1">First Name</span>
                  <input v-model="checkoutForm.firstName" class="mt-2 block w-full px-5 py-4 bg-gray-50 border-transparent focus:bg-white focus:ring-4 focus:ring-indigo-50/50 focus:border-indigo-500 rounded-2xl transition-all outline-none" placeholder="First Name">
                </label>
                <label class="block">
                  <span class="text-sm font-bold text-gray-700 ml-1">Last Name</span>
                  <input v-model="checkoutForm.lastName" class="mt-2 block w-full px-5 py-4 bg-gray-50 border-transparent focus:bg-white focus:ring-4 focus:ring-indigo-50/50 focus:border-indigo-500 rounded-2xl transition-all outline-none" placeholder="Last Name">
                </label>
                <label class="block sm:col-span-2">
                  <span class="text-sm font-bold text-gray-700 ml-1">Full Address</span>
                  <input v-model="checkoutForm.address" class="mt-2 block w-full px-5 py-4 bg-gray-50 border-transparent focus:bg-white focus:ring-4 focus:ring-indigo-50/50 focus:border-indigo-500 rounded-2xl transition-all outline-none" placeholder="Street name and house number">
                </label>
                <label class="block">
                  <span class="text-sm font-bold text-gray-700 ml-1">City</span>
                  <input v-model="checkoutForm.city" class="mt-2 block w-full px-5 py-4 bg-gray-50 border-transparent focus:bg-white focus:ring-4 focus:ring-indigo-50/50 focus:border-indigo-500 rounded-2xl transition-all outline-none" placeholder="City">
                </label>
                <label class="block">
                  <span class="text-sm font-bold text-gray-700 ml-1">Postal Code</span>
                  <input v-model="checkoutForm.postalCode" class="mt-2 block w-full px-5 py-4 bg-gray-50 border-transparent focus:bg-white focus:ring-4 focus:ring-indigo-50/50 focus:border-indigo-500 rounded-2xl transition-all outline-none" placeholder="12345">
                </label>
              </div>
            </section>

            <!-- Payment -->
            <section class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div class="flex items-center gap-3 mb-8">
                <div class="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold">3</div>
                <h2 class="text-2xl font-bold text-gray-900">Payment Selection</h2>
              </div>
              
              <div class="grid grid-cols-2 gap-4 mb-8">
                <button type="button" @click="checkoutForm.paymentMethod = 'credit-card'" 
                  :class="checkoutForm.paymentMethod === 'credit-card' ? 'border-indigo-600 ring-2 ring-indigo-50 bg-indigo-50/30' : 'border-gray-100 hover:border-indigo-200 bg-gray-50'"
                  class="flex flex-col items-center gap-2 p-6 rounded-2xl border-2 transition-all">
                  <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                  <span class="font-bold text-gray-900">Card</span>
                </button>
                <button type="button" @click="checkoutForm.paymentMethod = 'paypal'"
                  :class="checkoutForm.paymentMethod === 'paypal' ? 'border-indigo-600 ring-2 ring-indigo-50 bg-indigo-50/30' : 'border-gray-100 hover:border-indigo-200 bg-gray-50'"
                  class="flex flex-col items-center gap-2 p-6 rounded-2xl border-2 transition-all">
                  <svg class="w-6 h-6 text-indigo-600" fill="currentColor" viewBox="0 0 24 24"><path d="M7.076 21.337H2.47a.641.641 0 01-.633-.74L4.944 3.727a1.22 1.22 0 011.206-1.033H16.29c2.863 0 5.145 1.137 6.046 5.86 1.096 5.755-2.227 8.086-6.19 8.086h-2.122c-.6 0-1.114.414-1.25 1.01l-1.636 7.377a.641.641 0 01-.632.53a.641.641 0 01-.03 0z" /></svg>
                  <span class="font-bold text-gray-900">PayPal</span>
                </button>
              </div>

              <div v-if="checkoutForm.paymentMethod === 'credit-card'" class="space-y-6">
                <label class="block">
                  <span class="text-sm font-bold text-gray-700 ml-1">Card Number</span>
                  <input v-model="checkoutForm.cardNumber" class="mt-2 block w-full px-5 py-4 bg-gray-50 border-transparent focus:bg-white focus:ring-4 focus:ring-indigo-50/50 focus:border-indigo-500 rounded-2xl transition-all outline-none" placeholder="0000 0000 0000 0000">
                </label>
                <div class="grid grid-cols-2 gap-6">
                  <label class="block">
                    <span class="text-sm font-bold text-gray-700 ml-1">Expiry (MM/YY)</span>
                    <input v-model="checkoutForm.expiry" class="mt-2 block w-full px-5 py-4 bg-gray-50 border-transparent focus:bg-white focus:ring-4 focus:ring-indigo-50/50 focus:border-indigo-500 rounded-2xl transition-all outline-none" placeholder="12/26">
                  </label>
                  <label class="block">
                    <span class="text-sm font-bold text-gray-700 ml-1">CVC</span>
                    <input v-model="checkoutForm.cvc" class="mt-2 block w-full px-5 py-4 bg-gray-50 border-transparent focus:bg-white focus:ring-4 focus:ring-indigo-50/50 focus:border-indigo-500 rounded-2xl transition-all outline-none" placeholder="123">
                  </label>
                </div>
              </div>
            </section>
          </div>

          <!-- Order Summary Sidebar -->
          <div class="mt-10 lg:mt-0">
            <div class="bg-white rounded-3xl shadow-xl shadow-indigo-100/50 border border-gray-100 overflow-hidden sticky top-28">
              <div class="p-8 pb-0">
                <h2 class="text-2xl font-bold text-gray-900 mb-8">Summary</h2>
                <ul role="list" class="divide-y divide-gray-100">
                  <li v-for="item in summaryItems" :key="item.name" class="flex py-6">
                    <div class="flex-shrink-0 w-20 h-20 bg-gray-100 rounded-2xl overflow-hidden">
                      <img :src="item.image" :alt="item.name" class="w-full h-full object-cover">
                    </div>
                    <div class="ml-4 flex-1 flex flex-col justify-center">
                      <div class="flex justify-between text-base font-bold text-gray-900">
                        <h3>{{ item.name }}</h3>
                        <p>${{ item.price.toFixed(2) }}</p>
                      </div>
                      <p class="mt-1 text-sm text-gray-500">{{ item.details }}</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div class="p-8 bg-gray-50 border-t border-gray-100 space-y-4">
                <div class="flex items-center justify-between text-sm">
                  <p class="text-gray-500">Subtotal</p>
                  <p class="font-bold text-gray-900">${{ subtotal.toFixed(2) }}</p>
                </div>
                <div class="flex items-center justify-between text-sm">
                  <p class="text-gray-500">Shipping</p>
                  <p class="font-bold text-gray-900">${{ shipping.toFixed(2) }}</p>
                </div>
                <div class="pt-4 border-t border-gray-200">
                  <div class="flex items-center justify-between">
                    <p class="text-lg font-bold text-gray-900">Payment Total</p>
                    <p class="text-2xl font-black text-indigo-600">${{ total.toFixed(2) }}</p>
                  </div>
                </div>
                
                <button type="submit" class="mt-8 block w-full bg-indigo-600 text-white text-center py-5 rounded-2xl font-bold text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all duration-300">
                  Confirm $101.00 Payment
                </button>
                <div class="flex items-center justify-center gap-2 mt-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                  <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15l-5-5 1.41-1.41L11 14.17l7.59-7.59L20 8l-9 9z"/></svg>
                  PCI DSS Compliant & SSL Secure
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>

    <Footer />
  </div>
</template>
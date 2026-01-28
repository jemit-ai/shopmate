<script setup>
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
import { ref, onMounted } from 'vue';
import { useCartStore } from '../stores/cart';
import CartItem from '../components/cart/CartItem.vue';
import OrderSummary from '../components/cart/OrderSummary.vue';

/*const cartStore = useCartStore();

onMounted(() => {
    cartStore.getCart();
});

const subtotal = 96.00;
const shipping = 5.00;
const total = subtotal + shipping;*/

</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <Header />
    
    <main class="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="max-w-6xl mx-auto">
        <h1 class="text-4xl font-extrabold text-gray-900 mb-10 tracking-tight">Shopping Bag</h1>

        <div class="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
          
          <!-- Cart Items -->
          
          <CartItem/>

          <!-- Order Summary -->
          <!--OrderSummary /-->

        </div>
      </div>
    </main>

    <Footer />
  </div>
</template>
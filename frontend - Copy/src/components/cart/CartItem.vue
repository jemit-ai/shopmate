<template>

    <section class="lg:col-span-7 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <ul role="list" class="divide-y divide-gray-100">

            

            <li v-if="cartStore.cart.length" v-for="item in cartItems" :key="item.id" class="flex p-6 sm:p-8 hover:bg-gray-50/50 transition-colors">

                <!-- Product Image -->
                <div
                    class="flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32 bg-gray-100 rounded-2xl overflow-hidden shadow-inner">
                    <img :src="item.image" :alt="item.name" class="w-full h-full object-cover">
                </div>

                <!-- Product Details -->
                <div class="ml-6 flex-1 flex flex-col">

                    <!-- Title & Price -->
                    <div class="flex justify-between">
                        
                        <div>

                            <h3 class="text-lg font-bold text-gray-900 hover:text-indigo-600 transition-colors cursor-pointer">
                                {{ item.name }}
                            </h3>

                            <div class="mt-1 flex items-center text-sm text-gray-500 gap-3">

                                <CartItemAttribute :item="item" />

                            </div>

                        </div>

                        <!-- Price -->
                        <CartPrice :item="item" />
                        

                    </div>

                    <!-- Quantity & Remove -->
                    <div class="mt-auto flex items-center justify-between">
                        <!-- Quantity Select -->
                        <CartItemQty />
                        <!-- Remove Button -->
                        <CartItemRemove :item="item" />
                    </div>

                </div>

            </li>
            <p v-else>Your cart is empty</p>


        </ul>
    </section>

</template>
<script setup>

import { ref, onMounted } from 'vue'
import { useCartStore } from '../../stores/cart'
import CartItemAttribute from './section/CartItemAttribute.vue'
import CartItemQty from './section/CartItemQty.vue'
import CartItemRemove from './section/CartItemRemove.vue'
import CartPrice from './section/CartPrice.vue'

const cartStore = useCartStore()
const cartItems = ref([])

onMounted( async () => {

    try {
        await cartStore.getCart();
        cartItems.value = cartStore.cart.items;
    } catch (error) {
        console.error('Error fetching cart items:', error);
    }

});

</script>

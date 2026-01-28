<template>
    <button type="button"  v-on:click="removeItem(props.item)" class="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-xl">
        <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
    </button>
</template>
<script setup>

import { defineProps } from 'vue'
const props = defineProps({
    item: {
        type: Object,
        required: true
    }
});

import { useCartStore } from '../../../stores/cart'
import { useToast } from 'vue-toastification'
import { onMounted, ref } from 'vue'

const toast = useToast()
const cartStore = useCartStore()
const cartItems = ref([])

const removeItem = async (item) => {

        // Implement item removal logic here
        const productId = item.product_id;
        //console.log(`Remove item with Product ID: ${productId}`);

        try {

            await cartStore.removeFromCart(productId)
            toast.success('Item removed from cart 🗑️')      

        } catch (error) {
            console.error('Error removing item from cart:', error)
        }

}

/*
watch( async () => {

    try {
        await cartStore.getCart();
        console.log('Cart Items way:', cartStore.cart);
        cartItems.value = cartStore.cart;

    } catch (error) {
        console.error('Error fetching cart items:', error);
    }

});*/
</script>
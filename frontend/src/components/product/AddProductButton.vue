<template>

    <button @click="addToCart" :disabled="product.id===loadingId" class="w-full flex items-center justify-center gap-2 py-2.5 bg-gray-900 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all duration-300 transform active:scale-95 shadow-lg hover:shadow-indigo-200">
          
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"></path>
          </svg>

          {{ product.id===loadingId ? 'Adding...' : 'Add to Cart' }}
          
    </button>

</template>

<script setup>

import { useCartStore } from '../../stores/cart'
import { ref } from 'vue'
import { useToast } from 'vue-toastification'

const toast = useToast();
const cartStore = useCartStore();
const loading = ref(false);
const error = ref(null);
const loadingId = ref(null);

const props = defineProps({

    product: {
        type: Object,
        required: true
    }

})

//const emit = defineEmits(['add-to-cart'])

const addToCart = async () => {

    try {

      loading.value   = true;
      loadingId.value = props.product.id
        
      const response = await cartStore.addToCart({
        product_id: props.product.id,
        quantity: 1
      })

      toast.success('Product added to cart 🛒')


      loading.value = false;
      loadingId.value =null;

    } catch (err) {

        loading.value = false;
        error.value = err;

    } finally {
       
        loading.value = false;
    } 

}

</script>
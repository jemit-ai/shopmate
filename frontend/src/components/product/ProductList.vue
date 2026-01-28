<template>


    <div 
      ref="gridContainer"
      :class="[
        'grid gap-6 transition-all duration-700 ease-in-out',
        viewfrom === 'product_page' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'
      ]"
    >
        <ProductCard 
          v-for="(product, index) in products" 
          :key="product.id" 
          :product="product"
          class="animate-card-in"
          :style="{ animationDelay: `${index * 50}ms` }"
        />
    </div>

    <!-- Empty State -->
    <div v-if="!loading && products.length === 0" class="flex flex-col items-center justify-center py-20 bg-gray-50/50 rounded-xl border-2 border-dashed border-gray-200/60 transition-all duration-500 hover:bg-gray-50">
      <div class="relative mb-4">
        <svg class="relative h-12 w-12 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
      </div>
      <h3 class="text-lg font-bold text-gray-900 mb-1">No products found</h3>
      <p class="text-sm text-gray-500 max-w-xs text-center px-4">Try broadening your criteria.</p>
    </div>

    <!-- Enhanced Loading Skeleton -->
    <div v-if="loading" class="grid gap-6" :class="viewfrom === 'product_page' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'">
      <div v-for="i in 12" :key="i" class="space-y-3 animate-pulse">
        <div class="bg-gray-200 rounded-lg aspect-square w-full"></div>
        <div class="space-y-2 px-1">
          <div class="h-2 bg-gray-200 rounded-full w-1/4"></div>
          <div class="h-4 bg-gray-200 rounded-full w-3/4"></div>
          <div class="flex justify-between items-center pt-1">
            <div class="h-5 bg-gray-200 rounded-full w-1/3"></div>
            <div class="h-8 w-8 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    </div>

</template>

<script setup>

import ProductCard from './ProductCard.vue'
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '../../stores/products'
const emit = defineEmits(['productCount']);

const props = defineProps({
  viewfrom: {
    type: String,
    required: true
  }
})

const route = useRoute()
const productsStore = useProductsStore()

// Computed property to get products from store
const products = computed(() => productsStore.products)
const loading = computed(() => productsStore.loading)
const error = computed(() => productsStore.error)

onMounted(async () => {
    // Check if there's a search query in the URL
    const searchQuery = route.query.search
    
    if (searchQuery) {
        // Fetch products based on search query
        await productsStore.searchProducts(searchQuery)
    } else {
        // Fetch all products
        await productsStore.fetchProducts()
    }
    
    //emit('productCount', products.value.length)
})
</script>

<style scoped>
@keyframes cardEntrance {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.animate-card-in {
  animation: cardEntrance 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
  backface-visibility: hidden;
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: .5;
  }
}
</style>

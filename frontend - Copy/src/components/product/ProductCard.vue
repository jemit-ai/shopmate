<template>
  <div class="group relative bg-white rounded-xl shadow-sm hover:shadow-[0_15px_35px_rgba(0,0,0,0.1)] transition-all duration-500 overflow-hidden transform hover:-translate-y-2 border border-gray-100">
    <!-- Image Container -->
    <div class="relative aspect-square overflow-hidden bg-gray-50/50 m-1 rounded-lg">
      <img 
        :src="getProductImage(product)"
        :alt="product.name"
        class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
        @error="(e) => (e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop')"
      />
      
      <!-- Badges -->
      <div class="absolute top-2 left-2 flex flex-col gap-1">
        <span v-if="product.discount" class="bg-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-sm uppercase tracking-tight">
          -{{ product.discount }}%
        </span>
        <span v-if="product.is_new" class="bg-gray-900 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-sm uppercase tracking-tight">
          NEW
        </span>
      </div>
      
      <!-- Quick View Button -->
      <div class="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[1px]">
        <button class="bg-white/90 text-gray-900 px-4 py-2 rounded-md font-bold text-[10px] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-lg hover:bg-gray-900 hover:text-white">
          QUICK VIEW
        </button>
      </div>
    </div>
    
    <!-- Content -->
    <div class="p-3">
      <!-- Category & Price -->
      <div class="flex flex-col gap-1 mb-2">
        <span v-if="product.category" class="text-[9px] text-gray-400 font-bold uppercase tracking-widest">
          {{ product.category.name }}
        </span>
        <h3 class="font-bold text-sm text-gray-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">
          {{ product.name }}
        </h3>
      </div>
      
      <!-- Price Display -->
      <div class="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
        <div class="flex flex-col">
          <span class="text-[10px] text-gray-400 font-medium">Price</span>
          <div class="flex items-baseline gap-1.5">
            <span class="text-base font-bold text-gray-900">${{ product.price }}</span>
            <span v-if="product.old_price" class="text-[10px] text-gray-400 line-through">${{ product.old_price }}</span>
          </div>
        </div>
      </div>

      <!-- Add to Cart Button -->
      <div class="mt-3">

        <AddProductButton :product="product"/>

      </div>
    </div>
  </div>
</template>

<script setup>

import AddProductButton from './AddProductButton.vue'

const props = defineProps({
  product: {
    type: Object,
    default: () => ({})
  }
})

//const emit = defineEmits(['add-to-cart'])

const getProductImage = (product) => {
  if (product.image && product.image.startsWith('http')) {
    return product.image;
  }

  // High-quality category-based Unsplash fallbacks
  const category = (product.category?.name || product.name || '').toLowerCase();
  
  if (category.includes('cloth') || category.includes('fashion') || category.includes('shirt')) {
    return 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800&auto=format&fit=crop';
  }
  if (category.includes('tech') || category.includes('electronics') || category.includes('phone') || category.includes('laptop')) {
    return 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop';
  }
  if (category.includes('watch')) {
    return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop';
  }
  if (category.includes('shoe') || category.includes('sneaker')) {
    return 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop';
  }
  if (category.includes('home') || category.includes('furniture')) {
    return 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop';
  }

  // Generic premium product fallback
  return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop';
};


</script>
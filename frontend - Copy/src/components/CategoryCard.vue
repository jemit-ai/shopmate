<template>
  <router-link 
    :to="`/categories/${category.id}`"
    class="group relative bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
  >
    <!-- Image Container -->
    <div class="relative h-48 overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100">
      <img 
        v-if="category.image" 
        :src="category.image" 
        :alt="category.name" 
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div v-else class="w-full h-full flex items-center justify-center">
        <svg class="w-16 h-16 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
        </svg>
      </div>
      
      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
    
    <!-- Content -->
    <div class="p-5">
      <h4 class="font-bold text-lg text-gray-800 group-hover:text-indigo-600 transition-colors duration-300">
        {{ category.name }}
      </h4>
      <p v-if="category.description" class="text-sm text-gray-500 mt-1 line-clamp-2">
        {{ category.description }}
      </p>
      
      <!-- Arrow Icon -->
      <div class="mt-3 flex items-center text-indigo-600 font-medium text-sm">
        <span class="group-hover:mr-2 transition-all duration-300">Explore</span>
        <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
        </svg>
      </div>
    </div>
    
    <!-- Decorative corner -->
    <div class="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-500/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
  </router-link>
</template>

<script setup>
const props = defineProps({
  category: {
    type: Object,
    required: true
  }
})
</script>

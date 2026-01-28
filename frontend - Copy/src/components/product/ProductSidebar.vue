<template>
  <aside class="bg-white p-6 rounded-lg shadow-md sticky top-4">
    <h2 class="text-xl font-bold text-gray-900 mb-6">Filters</h2>

    <!-- Categories Filter -->
    <div class="mb-8">
      <h3 class="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Categories</h3>
      <div class="space-y-3">
        <label class="flex items-center cursor-pointer group">
          <input 
            type="checkbox" 
            v-model="filters.categories" 
            value="electronics"
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          >
          <span class="ml-3 text-sm text-gray-700 group-hover:text-indigo-600 transition-colors">Electronics</span>
        </label>
        <label class="flex items-center cursor-pointer group">
          <input 
            type="checkbox" 
            v-model="filters.categories" 
            value="fashion"
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          >
          <span class="ml-3 text-sm text-gray-700 group-hover:text-indigo-600 transition-colors">Fashion</span>
        </label>
        <label class="flex items-center cursor-pointer group">
          <input 
            type="checkbox" 
            v-model="filters.categories" 
            value="home"
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          >
          <span class="ml-3 text-sm text-gray-700 group-hover:text-indigo-600 transition-colors">Home & Living</span>
        </label>
        <label class="flex items-center cursor-pointer group">
          <input 
            type="checkbox" 
            v-model="filters.categories" 
            value="beauty"
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          >
          <span class="ml-3 text-sm text-gray-700 group-hover:text-indigo-600 transition-colors">Beauty</span>
        </label>
        <label class="flex items-center cursor-pointer group">
          <input 
            type="checkbox" 
            v-model="filters.categories" 
            value="sports"
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          >
          <span class="ml-3 text-sm text-gray-700 group-hover:text-indigo-600 transition-colors">Sports</span>
        </label>
      </div>
    </div>

    <!-- Price Range Filter -->
    <div class="mb-8">
      <h3 class="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Price Range</h3>
      <div class="space-y-4">
        <input 
          type="range" 
          v-model="filters.priceRange" 
          min="0" 
          max="1000" 
          step="10"
          class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        >
        <div class="flex justify-between items-center">
          <span class="text-sm font-medium text-gray-700">$0</span>
          <span class="text-sm font-bold text-indigo-600">${{ filters.priceRange }}</span>
          <span class="text-sm font-medium text-gray-700">$1000</span>
        </div>
      </div>
    </div>

    <!-- Brand Filter -->
    <div class="mb-8">
      <h3 class="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Brands</h3>
      <div class="space-y-3">
        <label class="flex items-center cursor-pointer group">
          <input 
            type="checkbox" 
            v-model="filters.brands" 
            value="apple"
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          >
          <span class="ml-3 text-sm text-gray-700 group-hover:text-indigo-600 transition-colors">Apple</span>
        </label>
        <label class="flex items-center cursor-pointer group">
          <input 
            type="checkbox" 
            v-model="filters.brands" 
            value="samsung"
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          >
          <span class="ml-3 text-sm text-gray-700 group-hover:text-indigo-600 transition-colors">Samsung</span>
        </label>
        <label class="flex items-center cursor-pointer group">
          <input 
            type="checkbox" 
            v-model="filters.brands" 
            value="sony"
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          >
          <span class="ml-3 text-sm text-gray-700 group-hover:text-indigo-600 transition-colors">Sony</span>
        </label>
        <label class="flex items-center cursor-pointer group">
          <input 
            type="checkbox" 
            v-model="filters.brands" 
            value="nike"
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          >
          <span class="ml-3 text-sm text-gray-700 group-hover:text-indigo-600 transition-colors">Nike</span>
        </label>
        <label class="flex items-center cursor-pointer group">
          <input 
            type="checkbox" 
            v-model="filters.brands" 
            value="adidas"
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          >
          <span class="ml-3 text-sm text-gray-700 group-hover:text-indigo-600 transition-colors">Adidas</span>
        </label>
      </div>
    </div>

    <!-- Rating Filter -->
    <div class="mb-8">
      <h3 class="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Rating</h3>
      <div class="space-y-3">
        <label class="flex items-center cursor-pointer group">
          <input 
            type="radio" 
            v-model="filters.rating" 
            value="4"
            class="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
          >
          <span class="ml-3 text-sm text-gray-700 group-hover:text-indigo-600 transition-colors flex items-center">
            <span class="text-yellow-400">★★★★</span>
            <span class="ml-1">& Up</span>
          </span>
        </label>
        <label class="flex items-center cursor-pointer group">
          <input 
            type="radio" 
            v-model="filters.rating" 
            value="3"
            class="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
          >
          <span class="ml-3 text-sm text-gray-700 group-hover:text-indigo-600 transition-colors flex items-center">
            <span class="text-yellow-400">★★★</span>
            <span class="ml-1">& Up</span>
          </span>
        </label>
        <label class="flex items-center cursor-pointer group">
          <input 
            type="radio" 
            v-model="filters.rating" 
            value="2"
            class="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
          >
          <span class="ml-3 text-sm text-gray-700 group-hover:text-indigo-600 transition-colors flex items-center">
            <span class="text-yellow-400">★★</span>
            <span class="ml-1">& Up</span>
          </span>
        </label>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="space-y-3 pt-6 border-t border-gray-200">
      <button 
        @click="applyFilters"
        class="w-full bg-indigo-600 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-200 shadow-sm hover:shadow-md"
      >
        Apply Filters
      </button>
      <button 
        @click="clearFilters"
        class="w-full bg-white text-gray-700 py-2.5 px-4 rounded-lg font-medium border border-gray-300 hover:bg-gray-50 transition-colors duration-200"
      >
        Clear All
      </button>
    </div>
  </aside>
</template>

<script setup>
import { ref, watch } from 'vue'

const filters = ref({
  categories: [],
  priceRange: 500,
  brands: [],
  rating: null
})

const emit = defineEmits(['filter-change'])

const applyFilters = () => {
  emit('filter-change', filters.value)
  console.log('Applied filters:', filters.value)
}

const clearFilters = () => {
  filters.value = {
    categories: [],
    priceRange: 500,
    brands: [],
    rating: null
  }
  emit('filter-change', filters.value)
}

// Optional: Auto-apply filters on change
watch(filters, (newFilters) => {
  // Uncomment to auto-apply filters without clicking "Apply Filters" button
  // emit('filter-change', newFilters)
}, { deep: true })
</script>

<style scoped>
/* Custom checkbox and radio styles */
input[type="checkbox"]:checked,
input[type="radio"]:checked {
  background-color: #4f46e5;
  border-color: #4f46e5;
}

/* Custom range slider thumb */
input[type="range"]::-webkit-slider-thumb {
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #4f46e5;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

input[type="range"]::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #4f46e5;
  cursor: pointer;
  border: none;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}
</style>

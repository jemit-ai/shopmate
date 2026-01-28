<template>
  <Header/>
  
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Page Header with Filter Toggle -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-3xl font-extrabold tracking-tight text-gray-900">All Products</h1>
        <p class="mt-2 text-sm text-gray-600">Showing {{ productCount }} products</p>
      </div>
      
      <!-- Mobile Filter Toggle -->
      <button 
        @click="showMobileFilters = !showMobileFilters"
        class="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path>
        </svg>
        Filters
      </button>
    </div>

    <!-- Main Grid Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
      
      <!-- Sidebar - Desktop -->
      <div class="hidden lg:block lg:col-span-1">
        <ProductSidebar @filter-change="handleFilterChange" />
      </div>

      <!-- Sidebar - Mobile (Overlay) -->
      <transition name="fade">
        <div 
          v-if="showMobileFilters" 
          class="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          @click="showMobileFilters = false"
        >
          <div 
            class="absolute right-0 top-0 h-full w-80 bg-white shadow-xl overflow-y-auto"
            @click.stop
          >
            <div class="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 class="text-lg font-semibold">Filters</h2>
              <button 
                @click="showMobileFilters = false"
                class="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            <div class="p-4">
              <ProductSidebar @filter-change="handleFilterChange" />
            </div>
          </div>
        </div>
      </transition>

      <!-- Products Grid -->
      <div class="lg:col-span-3">
        <!-- Sort Options -->
        <div class="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
          <p class="text-sm text-gray-600">
            <span class="font-medium text-gray-900">{{ filteredProducts }}</span> results
          </p>
          <select 
            v-model="sortBy"
            class="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest</option>
            <option value="rating">Best Rating</option>
          </select>
        </div>

        <!-- Products Grid -->
        
        <ProductList viewfrom="product_page"  />

        <!-- Pagination -->
        <div class="mt-12 flex items-center justify-center">
          <nav class="flex items-center gap-2">
            <button class="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
              Previous
            </button>
            <button class="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium">1</button>
            <button class="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">2</button>
            <button class="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">3</button>
            <button class="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
              Next
            </button>
          </nav>
        </div>
        
      </div>

    </div>
  </div>

  <Footer/>
</template>

<script setup>
import { ref } from 'vue'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import ProductSidebar from '../components/product/ProductSidebar.vue'
import ProductList from '../components/product/ProductList.vue'

const showMobileFilters = ref(false)
const sortBy = ref('featured')
const totalProducts = ref(0)
const filteredProducts = ref(156)

const handleFilterChange = (filters) => {
  console.log('Filters changed:', filters)
  // Here you would typically filter your products based on the selected filters
  // For now, we'll just log the filters
  
  // Example: Update filtered count based on filters
  // filteredProducts.value = applyFilters(products, filters).length
}
</script>

<style scoped>
/* Fade transition for mobile filter overlay */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.fade-enter-active .absolute {
  transition: transform 0.3s ease;
}

.fade-enter-from .absolute {
  transform: translateX(100%);
}

.fade-leave-to .absolute {
  transform: translateX(100%);
}
</style>
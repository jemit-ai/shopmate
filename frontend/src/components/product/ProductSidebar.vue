<template>
  <aside class="bg-white p-6 rounded-lg shadow-md sticky top-4">
    <h2 class="text-xl font-bold text-gray-900 mb-6">Filters</h2>

    <!-- Categories Filter -->
    <CategorySidebar :categories="categoriesList" v-model="selectedFilters.categoriesSelect"/>
    
    <!-- Price Range Filter -->
    <PriceSidebar v-model="selectedFilters.priceRange"/> 

    <!-- Brand Filter -->
    <!--BrandSidebar v-model="selectedFilters.brands"/-->
    
    <!-- Rating Filter -->
    <!--RatingSidebar v-model="selectedFilters.ratings"/--> 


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
import { ref, watch , reactive } from 'vue'
import PriceSidebar from '@/components/sidebar/product/price/Price.vue'
import CategorySidebar from '@/components/sidebar/product/categories/CategorySidebar.vue'
import BrandSidebar from '@/components/sidebar/product/brand/brand.vue'
import RatingSidebar from '@/components/sidebar/product/rating/rating.vue'

const selectedFilters = reactive({
  categoriesSelect: [],
  priceRange: [0, 2000],
  brands: [],
  ratings: []
})

const categoriesList = ref([
  { id: 1, name: 'Mobile' },
  { id: 2, name: 'Laptop' },
  { id: 3, name: 'Tablet' }
])


function applyFilters() {

  console.log('Selected filters:', selectedFilters)

}

function clearFilters() {
  selectedFilters.categoriesSelect = []
  selectedFilters.priceRange = [0, 2000]
  selectedFilters.brands = []
  selectedFilters.ratings = []
}


// Watch for price range changes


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

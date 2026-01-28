<script setup>
import { ref, onMounted } from 'vue'

import CategoryCard from '../components/CategoryCardOLD.vue';
import api from '../services/api';

const categories = ref([]);
const loading = ref(false)
const error = ref(null)

onMounted(() => {
    fetchCategories();
})

const fetchCategories = async () => {
    try {
        console.log('Fetching categories...');
        loading.value = true;
        const response = await api.get('/categories');
        console.log(response.data.data);
        categories.value = response.data.data;
    } catch (err) {
        error.value = err.response.data.message;
    } finally {
        loading.value = false;
    }
}

</script>
<template>

  <section class="py-16 container mx-auto px-6">
    <h3 class="text-2xl font-bold mb-8 text-gray-800">Shop by Category</h3>
    
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
      
     <CategoryCard v-for="category in categories" :key="category.id" :category="category"/>


    </div>
  </section>

</template>


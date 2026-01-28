<template>
  <div class="mb-8">
      <h3 class="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Categories</h3>
      <div class="space-y-3">

        <label v-for="cat in categories" :key="cat.id" class="flex items-center cursor-pointer group">

          <input 
            type="checkbox" 
            :value="cat.id" 
            @change="updateSelection"
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          >
          <span class="ml-3 text-sm text-gray-700 group-hover:text-indigo-600 transition-colors">{{ cat.name }}</span>
        
        </label>

      </div>
  </div>


  

</template>

<script setup>

import { ref } from 'vue'


const props = defineProps({
  categories: Array,
  modelValue: Array
})

const emit = defineEmits(['update:modelValue'])

function updateSelection(event) {

  const categoryId = parseInt(event.target.value)
  const isChecked = event.target.checked
  
  // Create a new array based on current modelValue
  let updatedSelection = [...(props.modelValue || [])]
  
  if (isChecked) {
    // Add the category ID if it's not already in the array
    if (!updatedSelection.includes(categoryId)) {
      updatedSelection.push(categoryId)
    }
  } else {
    // Remove the category ID from the array
    updatedSelection = updatedSelection.filter(id => id !== categoryId)
  }
  
  // Emit the updated array
  emit('update:modelValue', updatedSelection)

}


</script>
<template>

    <div class="mb-8">
      <h3 class="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Price Range</h3>
      <div class="space-y-4">
        <!-- Min Price Slider -->
        <div>
          <label class="text-xs text-gray-600 mb-1 block">Min Price</label>
          <input 
            type="range"  
            min="0" 
            :max="localMax" 
            step="10"
            v-model.number="localMin"
            @input="updatePriceRange"
            class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          >
        </div>
        
        <!-- Max Price Slider -->
        <div>
          <label class="text-xs text-gray-600 mb-1 block">Max Price</label>
          <input 
            type="range"  
            :min="localMin" 
            max="2000" 
            step="10"
            v-model.number="localMax"
            @input="updatePriceRange"
            class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          >
        </div>
        
        <div class="flex justify-between items-center pt-2">
          <span class="text-sm font-medium text-gray-700">${{ localMin }}</span>
          <span class="text-sm font-medium text-gray-500">to</span>
          <span class="text-sm font-medium text-gray-700">${{ localMax }}</span>
        </div>
      </div>
    </div>

</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Array,
    default: () => [0, 2000]
  }
})

const emit = defineEmits(['update:modelValue'])

// Initialize local values from props or defaults
const localMin = ref(props.modelValue?.[0] ?? 0)
const localMax = ref(props.modelValue?.[1] ?? 2000)

// Watch for external changes to modelValue
watch(() => props.modelValue, (newValue) => {
  if (newValue && Array.isArray(newValue)) {
    localMin.value = newValue[0] ?? 0
    localMax.value = newValue[1] ?? 2000
  }
}, { deep: true })

function updatePriceRange() {
  // Ensure min is not greater than max
  if (localMin.value > localMax.value) {
    localMin.value = localMax.value
  }
  
  // Emit the updated range to parent
  emit('update:modelValue', [localMin.value, localMax.value])
}

</script>

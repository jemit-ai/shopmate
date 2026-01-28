<template>
    <p class="text-lg font-bold text-gray-900">${{ item.price *item.quantity }}</p>
</template>

<script setup>

import { defineProps } from 'vue'
const props = defineProps({
    item: {
        type: Object,
        required: true
    }
});

</script>
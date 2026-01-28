<template>

    <!-- Color -->
        <span class="flex items-center gap-1.5">
                                    <span class="w-3 h-3 rounded-full bg-black"></span>
                                    Black
        </span>

        <span class="w-px h-3 bg-gray-200"></span>

    <!-- Size -->
        <span>Size: M</span>

</template>
<script setup>
defineProps({
  item: Object
})
</script>
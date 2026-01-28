<template>
    <div class="mb-8">
      <h3 class="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Rating</h3>
      <div class="space-y-3">
        <label class="flex items-center cursor-pointer group">
          <input 
            type="radio" 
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
</template>
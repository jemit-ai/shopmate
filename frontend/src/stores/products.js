import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'

export const useProductsStore = defineStore('products', () => {
    // State
    const products = ref([])
    const loading = ref(false)
    const error = ref(null)
    const searchQuery = ref('')
    const currentPage = ref(1)
    const totalProducts = ref(0)
    const perPage = ref(12)

    // Computed
    const hasError = computed(() => !!error.value)
    const isEmpty = computed(() => !loading.value && products.value.length === 0)
    const productCount = computed(() => products.value.length)
    const totalPages = computed(() => Math.ceil(totalProducts.value / perPage.value))

    // Methods
    const fetchProducts = async (query = null, page = 1) => {
        try {
            loading.value = true
            error.value = null

            const params = {
                page,
                per_page: perPage.value
            }

            if (query?.trim()) {
                params.name = query
                searchQuery.value = query
                currentPage.value = 1
            }

            const response = await api.get('/products', { params })
            console.log('Products fetched:', response.data)

            // Handle both array and paginated responses
            if (Array.isArray(response.data)) {
                products.value = response.data
                totalProducts.value = response.data.length
            } else if (response.data.data) {
                products.value = response.data.data
                totalProducts.value = response.data.total || response.data.data.length
            } else {
                products.value = []
                totalProducts.value = 0
            }

            currentPage.value = page

        } catch (err) {
            const errorMsg = err.response?.data?.message || err.message || 'Failed to fetch products'
            error.value = errorMsg
            console.error('Error fetching products:', err)
            products.value = []
            totalProducts.value = 0
        } finally {
            loading.value = false
        }
    }

    const searchProducts = async (query, page = 1) => {
        if (!query?.trim()) {
            error.value = 'Please enter a search query'
            return false
        }
        await fetchProducts(query, page)
        return true
    }

    const clearSearch = () => {
        searchQuery.value = ''
        products.value = []
        currentPage.value = 1
        error.value = null
    }

    const clearError = () => {
        error.value = null
    }

    const goToPage = async (page) => {
        await fetchProducts(searchQuery.value || null, page)
    }

    const resetFilters = async () => {
        clearSearch()
        await fetchProducts()
    }

    return {
        // State
        products,
        loading,
        error,
        searchQuery,
        currentPage,
        totalProducts,
        perPage,

        // Computed
        hasError,
        isEmpty,
        productCount,
        totalPages,

        // Methods
        fetchProducts,
        searchProducts,
        clearSearch,
        clearError,
        goToPage,
        resetFilters
    }
})

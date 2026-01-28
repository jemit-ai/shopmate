import { defineStore } from 'pinia'
import api from '../services/api'

export const useCartStore = defineStore('cart', {

    state: () => ({

        cart: [],
        loading: false,
        error: null

    }),

    getters: {

        cartCount: (state) => state.cart?.length || 0,

    },

    actions: {

        async getCart() {

            try {

                this.loading = true

                console.log('fetch Store State before:', this.cart.length);

                const response = await api.get('/cart')

                console.log('API Response for Cart:', response.data.data)

                this.cart = response.data.data   // ✅ consistent

                console.log('fetch Store State after:', this.cart.length);
                
            } catch (error) {

                this.error = error?.response?.data?.message

            } finally {

                this.loading = false

            }

        },

        async addToCart(product) {

            try {

                this.loading = true


                console.log('add Cart Store State Before:', this.cart.length);

                const response = await api.post('/cart/add', product)

                console.log('add Cart Store State api response:', response.data.cart.items);
 
                this.cart = response.data.cart.items   // ✅ update cart 

                //console.log('add Cart Store State Before:', this.cart.length);
                console.log('add Cart Store State After:', this.cart.length);

            } catch (error) {

                this.error = error?.response?.data?.message

            } finally {

                this.loading = false

            }

        },

        async removeFromCart(productId) {

            try {

                this.loading = true

                await api.delete(`/cart/remove/${productId}`)

                // ✅ Update local state (VERY IMPORTANT)

                console.log('Removing product with ID:', this.cart)

                this.getCart();  // Refresh cart after removal

                console.log('Remove:', this.cart)

                this.cart = this.cart.filter(
                    item => item.id !== productId
                )

            } catch (error) {

                this.error = error?.response?.data?.message

            } finally {

                this.loading = false

            }

        }

    }

})

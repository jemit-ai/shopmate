import { defineStore } from 'pinia'
import api from '../services/api'

export const useCartStore = defineStore('cart', {

    state: () => ({
        cart: [],
        loading: false,
        error: null
    }),

    getters: {
        cartCount: (state) => state.cart.length,
        //cartCount: (state) => Array.isArray(state.cart) ? state.cart.length : 0,
    },

    actions: {

        async getCartCount() {

            try {
                this.loading = true;
                const response = await api.get('/cart');
                this.cart = response.data.data;
            } catch (error) {
                this.error = error.response.data.message;
            } finally {
                this.loading = false;
            }

        },

        async getCart() {
            try {
                this.loading = true;
                const response = await api.get('/cart');
                //console.log('API Response for Cart:', response.data);
                this.cart = response.data;
                console.log('Cart Store State:', response);

            } catch (error) {
                this.error = error.response.data.message;
            } finally {
                this.loading = false;
            }
        },

        async addToCart(product) {

            try {

                this.loading = true;

                const response = await api.post('/cart/add', product);
                this.cart = response.data.data;

            } catch (error) {

                this.error = error.response.data.message;

            } finally {

                this.loading = false;

            }
        },

        async removeFromCart(productId) {

            try {

                this.loading = true;
                const response = await api.delete(`/cart/remove/${productId}`);
                //console.log('Remove from Cart Response:', response);
                //this.cart = response.data.data;

                this.cart = this.cart.filter(item => item.id !== productId);
                //this.cart = this.cart.filter(item => item.id !== id)

            }catch (error) {

                this.error = error.response.data.message;

            }finally {

                this.loading = false;

            }
        
        }
    }

})

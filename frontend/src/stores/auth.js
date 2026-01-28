import { defineStore } from "pinia";
import api from "../services/api";

export const useAuthStore = defineStore("auth", {

    state: () => ({
        user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null,
        loading: false,
        error: null,
        token: localStorage.getItem('token'),
    }),

    getters: {
        isAuthenticated: (state) => !!state.token,
        isAdmin: (state) => state.user?.role === 'admin',
    },

    actions: {

        async register(userData) {

            try {
                this.loading = true;
                const response = await api.post("/register", userData);

                console.log("Registration Response:", response);

                this.user = response.data.user;
                this.token = response.data.token;

            } catch (error) {
                this.error = error.response.data.message;
            } finally {
                this.loading = false;
            }

        },

        async login(credentials) {

            try {

                this.loading = true;
                const response = await api.post("/login", credentials);
                this.token = response.data.token;
                this.user = response.data.user;

                localStorage.setItem('token', this.token);
                localStorage.setItem('user', JSON.stringify(this.user));
                console.log("Login Response:", response);

            } catch (error) {
                this.error = error.response.data.message;
            } finally {
                this.loading = false;
            }

        },

        async logout() {

            this.user = null;
            this.token = null;
            this.error = null;
            this.loading = false;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        },

    },

});

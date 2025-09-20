import { defineStore } from "pinia";
import { useLocationStore } from "./location";

// API base URL configuration
// const baseUrl = "https://api.salonnz.com/api/admin/auth";
// const baseUrl = "http://127.0.0.1:8000/api/admin/auth";
const baseUrl = "http://127.0.0.1:8000/api/admin/auth";
// const baseUrl = "https://salonnz-api-dev-cleaned-production-962b.up.railway.app/api/admin/auth";

// Auth store definition
export const useAuthStore = defineStore({
  id: "auth",
  // Initial state with local storage values
  state: () => ({
    user: JSON.parse(localStorage.getItem("user") || null) || "",
    token: localStorage.getItem("token") || "",
    isLoggedIn: localStorage.getItem("token") ? true : false,
    permissions: JSON.parse(localStorage.getItem("permissions") || null) || [],
    client_id: localStorage.getItem("client_id") || "",
    business: localStorage.getItem("business") || "",
  }),

  actions: {
    // Handle user login request
    async login(loginForm) {
      return await $fetch(`${baseUrl}/login`, {
        method: "POST",
        body: loginForm.value,
      });
    },

    // Set user session after successful login
    makeLogin(response) {
      this.$state.isLoggedIn = true;
      this.$state.user = response.user;
      this.$state.token = response.token;
      this.$state.client_id = response.client_id;
      this.$state.business = response.business;

      // Store user data in localStorage
      localStorage.setItem("user", JSON.stringify(response.user));
      localStorage.setItem("token", response.token);
      localStorage.setItem("client_id", response.client_id);
      localStorage.setItem("business", JSON.stringify(response.business));

      // Process and store user permissions
      const per = [];
      response.user?.role?.permissions.forEach((e) => {
        per.push(e.slug);
      });
      this.$state.permissions = per;
      localStorage.setItem("permissions", JSON.stringify(per));
    },

    // Get user data from localStorage
    async getUser() {
      this.$state.user = JSON.parse(localStorage.getItem("user") || null);
      this.$state.token = localStorage.getItem("token") || null;
      this.$state.isLoggedIn = this.$state.user ? true : false;
      this.$state.permissions = JSON.parse(localStorage.getItem("permissions") || null) || [];
      this.$state.client_id = localStorage.getItem("client_id") || null;
    },

    // Handle user logout
    async logout() {
      await $fetch(`${baseUrl}/logout`, {
        method: "GET",
        headers: new Headers({
          Authorization: `Bearer ${this.$state.token}`,
          Accept: "application/json",
          "Content-Type": "application/json",
          "X-Client-Id": this.$state.client_id,
        }),
      })
        .then((response) => {
          // Clear localStorage and reset state
          localStorage.removeItem("user");
          localStorage.removeItem("token");
          localStorage.removeItem("permissions");
          localStorage.removeItem("client_id");
          this.resetState();
        })
        .catch((error) => {
          throw error;
        });
    },

    // Handle forgot password request
    async forgetPassword(loginForm) {
      return $fetch(`${baseUrl}/forget-password`, {
        method: "POST",
        body: loginForm.value,
      });
    },

    // Handle password reset request
    async resetPassword(loginForm) {
      return $fetch(`${baseUrl}/reset-password`, {
        method: "POST",
        body: loginForm.value,
      });
    },

    // Handle password change request
    async changePassword(loginForm) {
      return $fetch(`${baseUrl}/change-password`, {
        method: "POST",
        headers: new Headers({
          Authorization: `Bearer ${this.$state.token}`,
          Accept: "application/json",
          "Content-Type": "application/json",
          "X-Client-Id": this.$state.client_id,
        }),
        body: JSON.stringify(loginForm),
      });
    },

    // Handle new user registration
    async newRegister(loginForm) {
      return $fetch(`${baseUrl}/new-registration`, {
        method: "POST",
        body: JSON.stringify(loginForm),
      });
    },

    // Reset store state
    resetState() {
      this.$state.user = "";
      this.$state.token = "";
      this.$state.isLoggedIn = false;
      this.$state.permissions = [];
      this.$state.client_id = "";
      const locationStore = useLocationStore();
      locationStore.locationId = 1;
    },
  },
  persist: true,
});
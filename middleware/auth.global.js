import { useAuthStore } from '@/store/auth'

export default defineNuxtRouteMiddleware((to, from) => {
    const userStore = useAuthStore();
    if (!userStore.isLoggedIn && !to.fullPath.includes('/login')) {
        return navigateTo('/login')
    } else if (userStore.isLoggedIn && userStore.permissions.length === 0) {
        return navigateTo('/login')
    }
});
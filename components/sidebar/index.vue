<template>
    <div class="sidebar-container">
        <div class="sidebar-main">
            <div class="sidebar-top">
                <NuxtLink class="sidebar-tab top-logo" to="/">
                    <img src="../../assets/images/sidebar/salonz-logo.svg" alt="">
                </NuxtLink>
                <NuxtLink :class="{ 'active': isActive('/', true) }" to="/" class="sidebar-tab"
                    v-if="isPermissionGrantHandler('calendar')">
                    <img src="../../assets/images/sidebar/calendars.svg" alt="Image description" />
                    <p>Calendars</p>
                </NuxtLink>
                <NuxtLink :class="{ 'active': isActive('/quick-sale') }" to="/quick-sale" class="sidebar-tab"
                    v-if="isPermissionGrantHandler('quick-sale')">
                    <img src="../../assets/images/sidebar/quick-sale.svg" alt="Image description" />
                    <p>Quick Sale</p>
                </NuxtLink>
                <NuxtLink :class="{ 'active': isActive('/appointment') }" to="/appointment" class="sidebar-tab"
                    v-if="isPermissionGrantHandler('appointment')">
                    <img src="../../assets/images/sidebar/appointment.svg" alt="Image description" />
                    <p>Appointment</p>
                </NuxtLink>
                <NuxtLink :class="{ 'active': isActive('/client') }" to="/client" class="sidebar-tab"
                    v-if="isPermissionGrantHandler('customer')">
                    <img src="../../assets/images/sidebar/client.svg" alt="Image description" />
                    <p>Clients</p>
                </NuxtLink>
                <NuxtLink :class="{ 'active': isActive('/services') }" to="/services" class="sidebar-tab"
                    v-if="isPermissionGrantHandler('service')">
                    <img src="../../assets/images/sidebar/services.svg" alt="Image description" />
                    <p>Services</p>
                </NuxtLink>
                <NuxtLink :class="{ 'active': isActive('/staff') }" to="/staff" class="sidebar-tab"
                    v-if="isPermissionGrantHandler('staff')">
                    <img src="../../assets/images/sidebar/staff.svg" alt="Image description" />
                    <p>Staff</p>
                </NuxtLink>
                <NuxtLink :class="{ 'active': isActive('/product') }" to="/product" class="sidebar-tab"
                    v-if="isPermissionGrantHandler('products')">
                    <img src="../../assets/images/sidebar/product.svg" alt="Image description" />
                    <p>Product</p>
                </NuxtLink>
                <NuxtLink :class="{ 'active': isActive('/setting') }" to="/setting" class="sidebar-tab">
                    <img src="../../assets/images/sidebar/settings.svg" alt="Image description" />
                    <p>Settings</p>
                </NuxtLink>
            </div>
            <div class="sidebar-tab" @click="logout()">
                <img src="../../assets/images/sidebar/logout.svg" alt="Image description" />
                <p>Logout</p>
            </div>
        </div>
    </div>
</template>

<script>
import { useAuthStore } from '@/store/auth';
const router = useRouter();

export default ({
    methods: {
        isActive(routePath, exact = false) {
            if (exact) {
                return this.$route.path === routePath;
            } else {
                return this.$route.path.startsWith(routePath);
            }
        },
        logout() {
            const userStore = useAuthStore();
            userStore.logout().then((_response) => router.push("/login")).catch((error) => console.log("API error", error));
        }
    }
})
</script>

<style scoped src="./sidebar.css" />
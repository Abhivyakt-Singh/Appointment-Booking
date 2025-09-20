<template>
  <div class="main">
    <div class="body">
      <div :class="checkPath() && 'hide'" class="none">
        <Sidebar />
      </div>
      <div class="flex">
        <v-app>
          <slot />
        </v-app>
      </div>
      <NotificationSideBar :currentView="currentView" @current-view-update="currentViewHandle" />
    </div>
    <ToastModal />
  </div>
</template>

<script setup>
import Sidebar from "@/components/sidebar";
import NotificationSideBar from "@/components/reusable/sidebar/notification.vue";
import ToastModal from "@/components/toast-modal";

const route = useRoute();
const currentView = ref(null); // Add this line to define the currentView state

// Add the currentViewHandle method
const currentViewHandle = (value) => {
  currentView.value = value;
};

const checkPath = () => {
  const arr = [
    "/client/add-client",
    "/login",
    "/staff/add-staff",
    "/services/add-services",
    "/services/add-category",
  ];
  return arr.includes(route.path);
};
</script>

<style scoped>
.flex {
  width: 100%;
  height: 100vh;
}

.header {
  top: 0;
  right: 0;
  left: 0;
  z-index: 111;
}

.body {
  display: flex;
  align-items: flex-start;
  overflow: hidden;
}

.none {
  z-index: 1;
}

.bottom-nav {
  display: none;
}

.hide {
  display: none;
}

@media (min-width:950px) {
  .flex {
    width: calc(100% - 7rem);
    flex: 1;
  }
}

@media (max-width: 950px) {
  .none {
    display: none;
  }

  .bottom-nav {
    display: block;
  }
}
</style>
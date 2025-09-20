<template>
  <div v-if="showReviewSidebar" class="side-bar-container staff-sidebar appointment-sidebar services-sidebar">
    <v-card style="height: 100vh">
      <div class="sidebar-header">
        <v-icon @click="closeSidebar" icon="mdi-close" size="24" color="#566A7F" />
        <p class="card-title-text">Assign Service</p>
        <p />
      </div>
      <div class="sidebar-card-content">
        <div class="sidebar-search-container">
          <input placeholder="Search Services" />
          <v-icon icon="mdi-magnify" size="22" color="rgb(86, 106, 127)" />
        </div>
        <div class="sidebar-card-main frontend-card-main">
          <ServiceItemList :servicesData="servicesData" />
        </div>
      </div>
    </v-card>
    <div class="select-service-btn-container">
      <v-btn color="#002478" class="select-service-btn" @click="updateService">
        <p>Select</p>
      </v-btn>
    </div>
  </div>
</template>

<script setup>
import ServiceItemList from "../../components/setting/serviceItemList.vue";

const emit = defineEmits(["current-view-update"]);
const props = defineProps({
  showReviewSidebar: { type: String }
});

const closeSidebar = () => {
  emit('close-sidebar');
};

const { getServiceCategoryWithServices } = useService();
const servicesData = ref([]);
const loading = ref(false);

const updateService = () => {
  emit('close-sidebar');
}

onBeforeMount(async () => {
  loading.value = true
  let data = await getServiceCategoryWithServices();
  data = data.data;
  loading.value = false;
  servicesData.value = data.filter((item) => item.services.length > 0);
});
</script>

<style scoped src="../../pages/new-appointment.css" />
<style scoped src="../../pages/client/client.css" />
<style scoped src="../../pages/staff/staff.css" />
<style scoped src="../../pages/staff/add-staff/add-staff.css" />
<style scoped>
.services-sidebar {
  z-index: 999999999999999 !important;
}

.select-service-btn {
  padding: 1rem;
}

.frontend-card-main {
  height: calc(100vh - 12rem) !important;
  overflow-y: scroll;
  padding-bottom: 4rem;
}

.select-service-btn p {
  font-size: 1.2rem;
  font-weight: 600;
}

@media (max-width: 950px) {
  .v-btn {
    letter-spacing: 0 !important;
  }
}
</style>
<!-- Service Selection Sidebar Component -->
<!-- Displays services in a sidebar with tabs for All Services and Staff-specific services -->
<template>
    <div v-if="currentView === 'services-list'" class="side-bar-container appointment-sidebar">
        <v-card>
            <!-- Sidebar Header with back button and title -->
            <div class="sidebar-header">
                <v-icon @click="handleSideBarBack" icon="mdi-chevron-left" size="26" color="#566A7F" />
                <div class="title-container">
                    <p class="card-title-text">Select Services</p>
                </div>
            </div>

            <!-- Main content area for services -->
            <div class="sidebar-card-content select-services-card-content">
                <!-- Tabs to switch between All Services and Staff-specific services -->
                <div v-if="showTab" class="service-tab">
                    <v-tabs v-if="staff" v-model="tab">
                        <v-tab value="one">All Services</v-tab>
                        <v-tab :disabled="!staff" value="two">{{ staff?.name }}</v-tab>
                    </v-tabs>
                </div>

                <div class="sidebar-card-main">
                    <!-- Loading skeleton while fetching services -->
                    <div v-if="loading">
                        <div v-for="item in Array.from({ length: 15 }, (_, index) => ({ id: index }))"
                            class="skeleton mh1 skeleton-text skeleton-text__body" />
                    </div>

                    <template v-else>
                        <!-- Search bar for filtering services -->
                        <v-card-text class="search-bar-container">
                            <div class="search-container">
                                <input placeholder="Search Services..." type="search" v-model="searchTerm" />
                                <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
                            </div>
                        </v-card-text>
                        <!-- Service list items grouped by category -->
                        <div v-for="parentItem in tab === 'one' ? serviceCategoryWithServices : staffServicesArr">
                            <ServiceList :type="type" :currentViewBack="currentViewBack"
                                :handleCurrentViewClick="handleCurrentViewClick" :serviceSelected="serviceSelected"
                                :handleServiceClick="handleServiceClick" :parentItem="parentItem" :service="service" />
                        </div>
                    </template>
                </div>
            </div>
        </v-card>
    </div>
</template>

<script setup>
import ServiceList from "@/components/service/service-item.vue";
import { useLocationStore } from '~/store/location';
import _ from "lodash";

const { getServiceCategoryWithServicesByLocationId } = useService();

const tab = ref("one");  // Controls active tab (All Services vs Staff Services)
const service = ref(false)  // Tracks service selection state
const serviceCategoryWithServices = ref([]);  // Stores all service categories with their services
const allServiceCategoryWithServices = ref([]);  // Backup of all services for search filtering
const staffServicesArr = ref([]);  // Stores staff-specific services
const allStaffServicesArr = ref([]);  // Backup of staff services for search filtering
const serviceSelected = ref();  // Currently selected service
const locationStore = useLocationStore();
const loading = ref(false);  // Loading state tracker
const searchTerm = ref("");  // Search input value

const props = defineProps({
    currentView: { type: String, required: false },
    currentViewBack: { type: String, },
    context: { type: String, },
    handleServiceSelect: { type: Function, },
    toggleSideBarBack: { type: Function },
    currentBackState: { type: String },
    type: { type: String },
    performedBy: { type: String },
    staff: { type: String },
    showTab: { type: String, default: true }
});

// Event emitter for view updates
const emit = defineEmits(["current-view-update"]);

// Handle service selection logic
const handleServiceClick = (item) => {
    if (item.price_options.length <= 1) {
        handleCurrentViewClick(props.currentViewBack, item?.price_options?.[0]);
    } else if (serviceSelected.value === item?.id) {
        serviceSelected.value = -1;
    } else {
        serviceSelected.value = item?.id;
    }
};

// Navigation handler for view updates
const handleCurrentViewClick = (view, data) => {
    emit("current-view-update", view);
    if (props.context === "quick-sale" || props?.context === "calendar") {
        props?.handleServiceSelect(data);
    }
};

// Back button handler
const handleSideBarBack = () => {
    if (props?.toggleSideBarBack) {
        props?.toggleSideBarBack(props?.currentBackState)
    } else {
        emit("current-view-update", props?.currentViewBack);
    }
}
onBeforeMount(async () => {
    const location = locationStore.locationId || 1;
    loading.value = true;

    // Fetch and sort service categories
    const { data: serviceData } = await getServiceCategoryWithServicesByLocationId(location);
    serviceCategoryWithServices.value = _.orderBy(
        serviceData.filter(e => e.services.length > 0),
        [(customer) => customer.name.toLowerCase()],
        ["asc"]
    );
    allServiceCategoryWithServices.value = serviceCategoryWithServices.value;

    // Fetch staff-specific services if staff is selected
    if (props?.staff?.id && serviceCategoryWithServices.value.length > 0) {
        const staffData = JSON.parse(JSON.stringify(serviceCategoryWithServices.value)).filter(serviceCategory => {
            const services = serviceCategory.services.filter(service =>
                service.staffs.some(staff => staff.id == props.staff.id)
            );

            if (services.length > 0) {
                serviceCategory.services = services;
                return true;
            } else {
                return false;
            }
        });

        staffServicesArr.value = _.orderBy(
            staffData.filter(e => e.services.length > 0),
            [(customer) => customer.name.toLowerCase()],
            ["asc"]
        );
        allStaffServicesArr.value = staffServicesArr.value;
    }

    loading.value = false;
});

// Watch for search term changes and filter services accordingly
watch(
    () => searchTerm.value,
    () => {
        if (searchTerm.value.length > 0) {
            const keyword = searchTerm.value.trim().toLowerCase();

            // Filter both service categories and staff services based on search term
            serviceCategoryWithServices.value = allServiceCategoryWithServices.value.filter(
                item => item.name.toLowerCase().includes(keyword) ||
                    item.services.some(service => service.name.toLowerCase().includes(keyword))
            );

            staffServicesArr.value = allStaffServicesArr.value.filter(
                item => item.name.toLowerCase().includes(keyword) ||
                    item.services.some(service => service.name.toLowerCase().includes(keyword))
            );
        } else {
            // Reset to original lists when search is cleared
            serviceCategoryWithServices.value = allServiceCategoryWithServices.value;
            staffServicesArr.value = allStaffServicesArr.value;
        }
    }
);
</script>

<style scoped src="../../pages/new-appointment.css" />
<style scoped>
.select-services-card-content {
    height: calc(100vh - 4rem);
    padding-bottom: 2rem;
}

.sidebar-header p {
    font-size: var(--font-size-semi-large);
}

.title-container {
    flex: 1;
    display: flex;
    justify-content: center;
}

.sidebar-card-main {
    padding: 0 .5rem;
}

.service-tab {
    display: flex;
    padding: 0;
    justify-content: center;
}

.performedBy {
    margin-right: .5rem;
}

.search-container {
    border: 1px solid #566a7f;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #566a7f99;
    margin: 0.4rem 0 !important;
    padding-right: 1rem;
    border-radius: 20rem;
    width: 90%;

}

.search-container input {
    border: none;
    flex: 1;
    padding: 0.8rem 2rem;
    outline: none;
    border-radius: 20rem;
    font-size: clamp(var(--font-size-small), 2.5vw, var(--font-size-medium));
}

.search-container input::-webkit-input-placeholder {
    font-size: 1.1rem;
    color: #566a7f99;
}

.search-bar-container {
    display: flex;
    justify-content: center;
    align-items: center;

}

@media (max-width:950px) {
    .sidebar-header p {
        font-size: 1.4rem;
    }

    .select-services-card-content {
        height: calc(100vh - 0rem);
        padding-bottom: 4.5rem;
    }
}
</style>
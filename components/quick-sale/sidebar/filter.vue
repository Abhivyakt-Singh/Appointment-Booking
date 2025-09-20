<!-- Filter Sidebar Component -->
<!-- Provides location and staff filtering options for quick sale transactions -->
<template>
    <div class="side-bar-container filter-sidebar" v-if="currentView === 'filter'">
        <!-- Main Filter Selection View -->
        <v-card style="height: 100vh;" v-if="filterType === 1">
            <div class="sidebar-header">
                <!-- Navigation Controls -->
                <v-icon icon="mdi-close" size="24" color="#566A7F" @click="handleCurrentView('quick-sale')" />
                <p class="card-title-text">Filter</p>
                <p />
            </div>
            <div class="sidebar-card-content">
                <div class="sidebar-card-main">
                    <!-- Location Selector - Only shown if multiple locations exist -->
                    <template v-if="locationList.length > 1">
                        <Select placeholder="Select Location" :name="currentLocation?.name"
                            :subName="`${currentLocation?.address_line_1 || ''} ${currentLocation?.address_line_2 || ''}`"
                            @get-select="filterType = 2" :hasImage="false" />
                    </template>
                    <!-- Staff Selector - Only shown if user has permission -->
                    <Select :url="currentStaff?.image" placeholder="Select Staff" :name="currentStaff?.name"
                        @get-select="filterType = 3" v-if="isPermissionGrantHandler('view_other_sale')" />
                </div>
            </div>
        </v-card>

        <!-- Location Selection View -->
        <v-card v-if="filterType === 2" style="height:100vh">
            <div class="sidebar-header">
                <v-icon icon="mdi-arrow-left" size="24" color="#566A7F" @click="filterType = 1" />
                <p class="card-title-text">Location</p>
                <p />
            </div>
            <div class="sidebar-card-content">
                <!-- Location List -->
                <div class="sidebar-card-main">
                    <div class="textbox location_textbox" v-for="loc in locationList" :key="loc.id"
                        @click="selectLocation(loc)">
                        <div class="d-flex align-center">
                            <img src="~/assets/images/setting-icons/location.png" alt="" width="30" />
                            <div class="ml-5">
                                <h3 class="capitalize-first">{{ loc?.name }}</h3>
                                <p class="capitalize-first">{{ loc?.address_line_1 }}, {{ loc?.address_line_2 }}</p>
                            </div>
                        </div>
                        <v-icon size="26" color="#002478">mdi-chevron-right</v-icon>
                    </div>
                </div>
            </div>
        </v-card>

        <!-- Staff Selection View -->
        <v-card v-if="filterType === 3">
            <div class="sidebar-header">
                <v-icon icon="mdi-arrow-left" size="24" color="#566A7F" @click="filterType = 1" />
                <p class="card-title-text">Staff</p>
                <p />
            </div>
            <div class="sidebar-card-content">
                <div class="sidebar-card-main">
                    <!-- Staff Search Box -->
                    <v-card-text>
                        <div class="search-container">
                            <input placeholder="Search..." type="search" v-model="searchTerm" />
                            <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
                        </div>
                    </v-card-text>
                    <!-- Staff List -->
                    <div class="textbox location_textbox" v-for="staff in staffList" :key="staff.id"
                        @click="currentStaff = staff; filterType = 1">
                        <div class="d-flex align-center">
                            <!-- Staff Avatar -->
                            <div v-if="staff.image" class="capitalize-contianer">
                                <img v-if="staff.image" :src="staff.image" alt="" class="rounded-circle" />
                            </div>
                            <div v-else class="capitalize-contianer">
                                <h5>{{ staff?.name?.[0]?.toUpperCase() }}</h5>
                            </div>
                            <div class="ml-5">
                                <h3 class="capitalize-first">{{ staff.name }}</h3>
                            </div>
                        </div>
                        <v-icon size="26" color="#002478">mdi-chevron-right</v-icon>
                    </div>
                </div>
            </div>
        </v-card>

        <!-- Filter Action Buttons -->
        <div class="select-service-btn-container select-service-btn_contain" v-if="filterType === 1"
            style="flex-direction: row !important; align-items: center !important;">
            <div class="select-service-btn select-service-btn_  btn-border red-border filter-side-bar-cancel-btn mr-4"
                @click="clearFilter()">
                <p>Clear All</p>
            </div>
            <div color="#002478" class="select-service-btn select-service-btn_ " @click="getAppointment()">
                <p>Apply</p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useLocationStore } from "@/store/location";
import Select from "@/components/select/component.vue";

// Component state management
const filterType = ref(1);  // Controls which filter view is shown
// const locationList = ref([]);  // Stores available locations
const currentLocation = ref(null);  // Selected location
const staffList = ref([]);  // Filtered staff list
const currentStaff = ref(null);  // Selected staff member
const searchTerm = ref('');  // Staff search input
const allStaff = ref([]);  // Complete staff list for filtering

const locationStore = useLocationStore();
const locationList = computed(() => locationStore.filteredLocations);

// const { getLocations } = useLocation();
const { getStaff } = useStaff();

// Event emitter for parent communication
const emit = defineEmits(['current-view-update']);

// Component props
const props = defineProps({
    currentView: { type: String, required: false },
});

// Reset all filters to default state
const clearFilter = () => {
    currentLocation.value = null;
    currentStaff.value = null;
    getStaffList();
    getAppointment();
};

// Emit selected filters to parent
const getAppointment = () => {
    emit('current-view-update', {
        'type': 2,
        'view': 'quick-sale',
        'location': currentLocation.value,
        'staff': currentStaff.value
    });
};

// Handle view navigation
const handleCurrentView = (params) => {
    emit('current-view-update', params);
};

// Fetch and set active locations
// const getActiveLocations = async () => {
//     const { data } = await getLocations();
//     locationList.value = data.filter((loc) => loc.status > 0);
// };

// Fetch and set staff list
const getStaffList = async () => {
    const { data } = await getStaff();
    staffList.value = data;
    allStaff.value = data;
};

// Handle location selection
const selectLocation = (loc) => {
    currentLocation.value = loc;
    getStaffList();
    filterType.value = 1;
}

// Initialize component data
onBeforeMount(async () => {
    // getActiveLocations();
    getStaffList();
});

// Watch for staff search input changes
watch(
    () => searchTerm.value,
    () => {
        if (searchTerm.value.length > 0) {
            let keyword = searchTerm.value.trim().toLowerCase();
            const filteredStaff = allStaff.value.filter(({ name }) =>
                name.toLowerCase().startsWith(keyword)
            );
            staffList.value = filteredStaff.length ? filteredStaff : [];
        } else {
            staffList.value = allStaff.value;
        }
    },
);
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped src="../../../pages/quick-sale/quick-sale.css" />
<style scoped src="../../../pages/appointment/appointment.css" />
<style scoped>
.capitalize-contianer {
    border: .1rem solid var(--primary-color);
    width: 3rem;
    height: 3rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 5rem;
}

.capitalize-contianer h5 {
    font-size: 1.6rem;
}

.image-rounded {
    left: 1rem;
    bottom: 1.2rem;
    position: absolute;
}

.select-service-btn_contain {
    column-gap: 1rem;
}

.select-service-btn_ {
    background: var(--primary-color) !important;
    text-align: center;
    padding: 0.8rem !important;
    border-radius: 0.5rem;
    cursor: pointer;
}

.red-border {
    background: transparent !important;
}

.select-service-btn_ p {
    font-size: var(--font-size-small) !important;
    font-weight: var(--font-weight-bold) !important;
}

.location_textbox {
    cursor: pointer;
}

.location_textbox:hover {
    background-color: #e9efff;
}

.rounded-circle {
    width: 100%;
    height: 100%;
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

@media (max-width: 950px) {
    .select-service-btn_contain {
        bottom: 0 !important;
        padding: 0.3rem 1rem !important;
    }
}
</style>
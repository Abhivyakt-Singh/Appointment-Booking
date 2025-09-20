<template>
  <div class="container">
    <!-- Mobile header (Heading + Close sidebar button) -->
    <MobileHeader v-on:update-child="closePage" title="Filter" />
    <!-- Location sidebar to select/change location -->
    <template v-if="showLocation">
      <LocationSideBar :locations="locations" @get-loction="handleCurrentView" />
    </template>
    <div class="main-view">
      <div class="f-row">
        <div class="fcc" v-html="CalendarIcon" />
        <h6 class="section-text">Calendar View</h6>
      </div>
      <!-- Buttons to change viewType (Day, ThreeDay, Week, List) -->
      <div class="cal-view-container-main px">
        <div @click="changeCurrentView('Day')" v-ripple class="calendar-view-container fcc rg5 col">
          <div class="view-container">
            <div class="view-circle fcc" :class="calendarStore.viewType === 'Day' && 'view-circle-active'">
              <v-icon icon="mdi-view-day-outline" size="22" />
            </div>
          </div>
          <p class="view-circle-text">Day</p>
        </div>
        <div @click="changeCurrentView('ThreeDay')" v-ripple class="calendar-view-container fcc rg5 col">
          <div class="view-container">
            <div :class="calendarStore.viewType === 'ThreeDay' && 'view-circle-active'" class="view-circle fcc">
              <v-icon icon="mdi-view-week-outline" size="22" />
            </div>
          </div>
          <p class="view-circle-text">3 Day</p>
        </div>
        <div @click="changeCurrentView('Week')" v-ripple class="calendar-view-container fcc rg5 col">
          <div class="view-container">
            <div class="view-circle fcc" :class="calendarStore.viewType === 'Week' && 'view-circle-active'">
              <v-icon icon="mdi-view-week" size="22" />
            </div>
          </div>
          <p class="view-circle-text">Week</p>
        </div>
        <div @click="changeCurrentView('List')" v-ripple class="calendar-view-container fcc rg5 col">
          <div class="view-container">
            <div class="view-circle fcc" :class="calendarStore.viewType === 'List' && 'view-circle-active'">
              <v-icon icon="mdi-view-list" size="22" />
            </div>
          </div>
          <p class="view-circle-text">List</p>
        </div>
      </div>
      <!-- Select Location section -->
      <div class="f-row mt1">
        <div class="fcc" v-html="LocationIcon" />
        <h6 class="section-text">Select Location</h6>
      </div>
      <!-- Button to open location sidebar -->
      <div class="cal-view-container-main">
        <div @click="handleCurrentView('select-location')" v-ripple class="location-container px">
          <div class="location-box">
            <p class="location-text">
              {{ locations[locationStore.locationId - 1]?.name }}
            </p>
            <p>
              {{ locations[locationStore.locationId - 1]?.address_line_1 }}
            </p>
          </div>
          <v-icon icon="mdi-chevron-right" size="22" color="#757D8A" />
        </div>
      </div>
      <!-- Select Staff section -->
      <div class="f-row mt1">
        <div class="fcc" v-html="StaffIcon" />
        <h6 class="section-text">Select Staff</h6>
      </div>
      <div class="staff-list-container">
        <!-- Skeleton loader while loading data -->
        <div v-if="loading" class="skeleton-loader">
          <div class="skeleton-item" />
          <div class="skeleton-item" />
          <div class="skeleton-item" />
          <div class="skeleton-item" />
        </div>

        <!-- Conditional rendering based on the length of staffs -->
        <div v-else-if="staffs.length === 1" class="no-staff-message">
          <!-- No staff in this location -->
        </div>
        <div v-else>
          <!-- Staff list -->
          <div v-for="item in staffs" :key="item.id" @click="handleCurrentStaff(item)" v-ripple class="staff-list px"
            :class="item?.id === calendarStore.mobileSelectedStaff && 'selected__staff_active'">
            <div class="staff-list-item">
              <div class="fcc cg1">
                <p class="staff-name">
                  <span class="initial-letter" v-if="!item.image">{{ item.name.at(0) }}</span>
                  <img v-else :src="item.image" alt="" width="22" height="22" class="rounded-circle">
                  {{ item.name }}
                </p>
              </div>
              <v-icon v-if="item?.id === calendarStore.mobileSelectedStaff" icon="mdi-check" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from '@/components/calendar/mobile-header.vue';
import LocationSideBar from "@/components/calendar/sidebar/select-location.vue";
import { CalendarIcon, LocationIcon, StaffIcon } from '~/assets/svg/svgs';
import { useLocationStore } from "@/store/location";
import { useCalendar } from '~/store/calendar';

const emit = defineEmits(['update:side-bar']);  // Emit events for updating the current view
// const { getLocations } = useLocation();  // Function to fetch locations
const locationStore = useLocationStore();  // Get location store
const calendarStore = useCalendar();  // Get calendar store
const selectedStaff = ref(1);  // Local state to track the selected staff
const showLocation = ref(false);  // State to track the visibility of the location sidebar
const loading = ref(true);  // Loading state
// const locations = ref([]);  // List of locations
const locations = computed(() => locationStore.filteredLocations);

const props = defineProps({
  staffs: { type: Array, required: false },
  SelectedStaff: { type: String || Number, required: false },
  viewType: String
});

// Function to change the current view
function changeCurrentView(params) {
  calendarStore.viewType = params
  closePage()
  emit('calendarViewHandle', params)
}

// Function to close the sidebar
function closePage() {
  emit('update:side-bar', null)
}

// Function to handle staff selection
function handleCurrentView(params) {
  showLocation.value = !showLocation.value
}

// Function to handle staff selection
function handleCurrentStaff(params) {
  closePage()
  selectedStaff.value = params?.id;
  calendarStore.mobileSelectedStaff = params?.id
  calendarStore.SelectedStaff = params?.id
  emit('updateSelectedStaff', params?.id)
}

// Initialize the component
onBeforeMount(async () => {
  calendarStore.viewType = props.viewType;  // Update view type in store from props
  // locations.value = locationStore.locations.filter((loc) => loc.status > 0);
  // Set the default selected staff
  if (calendarStore.mobileSelectedStaff == 0) {
    props.staffs.map(
      item => item.id !== calendarStore.mobileSelectedStaff ? calendarStore.mobileSelectedStaff = props.SelectedStaff : null
    )
  }
});

// Watch for changes in staffs and update loading state
watch(() => props.staffs, (newStaffs) => {
  if (newStaffs && newStaffs.length > 0) {
    loading.value = true;
    setTimeout(() => {
      loading.value = false;
    }, 300);
  }
}, { immediate: true });
</script>

<style scoped>
.container {
  background-color: #fff;
  position: fixed;
  z-index: 1111;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  height: 100vh;
}
.mt1 {
  margin-top: 1rem;
}
.px {
  padding: .5rem 1rem;
}
.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  z-index: 111;
  background: #fff;
}
.header-text {
  font-size: 1.3rem;
  color: #002478;
}
.main-view {
  padding: .5rem 1rem;
}
.section-text {
  color: #002478;
  font-size: 1.4rem;
}
.cg1 {
  column-gap: 1rem;
}
.f-row {
  display: flex;
  align-items: center;
  column-gap: 1.5rem;
  margin-bottom: 1rem;
}
.rg5 {
  row-gap: .5rem;
}
.fcc {
  display: flex;
  align-items: center;
  justify-content: center;
}
.col {
  flex-direction: column;
}
.view-circle {
  height: 3rem;
  width: 3rem;
  border-radius: 10rem;
  color: #002478;
  border: .1rem solid #002478;
}
.view-circle-active {
  color: #fff;
  background-color: #002478;
}
.view-circle-text {
  color: #566A7F;
}
.cal-view-container-main {
  display: flex;
  align-items: center;
  column-gap: 2rem;
  padding-top: 1rem;
  padding-bottom: 1rem;
  border-bottom: .1rem solid #E2E2EA
}
.location-container {
  display: flex;
  align-items: center;
  column-gap: 2.5rem;
  justify-content: space-between;
  flex: 1;
}
.location-box {
  color: #566A7F;
}
.location-box .location-text {
  font-size: 1.2rem;
  font-weight: 600;
}
.staff-list-container {
  padding-bottom: 1rem;
  overflow: scroll;
  height: 50vh;
  height: calc(100vh - 25rem);
  display: flex;
  flex-direction: column;
  gap: .5rem;
}
.staff-list-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  column-gap: 1rem;
}
.staff-avatar {
  width: 3.5rem;
  height: 3.5rem;
  border: .2rem solid #002478;
  border-radius: 5rem;
}
.staff-avatar img {
  width: 100%;
  border-radius: 5rem;
}
.staff-list-item .staff-name {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: #566A7F;
  font-size: 1.4rem;
}
.staff-name img {
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid #002478;
  padding: .1rem;
}
.initial-letter {
  font-size: 1.2rem;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  text-transform: uppercase;
  display: grid;
  place-items: center;
  color: white;
  background: var(--primary-color);
}
.v-selection-control {
  flex: 0 !important;
}
.selected__staff_active {
  background-color: #EFEFFF;
  border-radius: .2rem;
}
.skeleton-loader {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.skeleton-item {
  width: 100%;
  height: 3.5rem;
  background-color: #e0e0e0;
  border-radius: 4px;
  animation: pulse 1.5s infinite;
}
@keyframes pulse {
  0% {
    background-color: #e0e0e0;
  }
  50% {
    background-color: #f0f0f0;
  }
  100% {
    background-color: #e0e0e0;
  }
}
</style>
<template>
  <div class="main using-flex">
    <!-- Client's detail view for both mobile and desktop (only name includes Mobile, but it is for both mobile and desktop) -->
    <ClientMobileDetail v-if="customerId" :id="customerId" @resetClientId="customerId = null" />
    <!-- Appointments header for mobile -->
    <MobileHeader title="Appointments" fromPage="/setting" blank=" " />
    <!-- Calendar Header for desktop (Calendar header is not for mobile, it is for desktop only) -->
    <CalendarHeader v-if="!isMobile" />

    <!-- Main Appointments Page Wrapper -->
    <div class="appointment-box">
      <div class="appointment">
        <!-- Heading for desktop -->
        <h3 class="card-title-text pt-4 pl-4 mb-4 none">Appointments</h3>
        <div class="d-flex align-center filter position-relative pdj">
          <!-- Toggle search button for mobile (toggles the visibility for search input for mobile) -->
          <div class="mobile-search" @click="toggleSearch">
            <v-icon v-if="!showDesktopSearch" icon="mdi-magnify" size="24" color="#566A7F" />
          </div>

          <!-- Appointments Filter Buttons (Display corresponding sidebars) -->
          <div class="filter-btns">
            <v-btn variant="outlined" class="mr-4 btn-border font-changes" @click="filterType = 0">Month To Date</v-btn>

            <v-btn variant="outlined" class="btn-border m-none font-changes" @click="filterType = 1">
              <span>Filters</span>
              <div v-html="IFilter" />
            </v-btn>

            <v-btn variant="outlined" class="mr-4 btn-border font-changes" @click="filterType = 4">Sort By</v-btn>
            <div class="btn-border mobile-btn_ small-btn" @click="filterType = 1" v-html="IFilter" />
          </div>
        </div>

        <!-- Search input for mobile -->
        <div v-if="showDesktopSearch" class="mobile-search full-viewinput">
          <v-card-text>
            <div class="search-container mt-4" style="margin-left: auto !important; margin-right: auto !important;">
              <input placeholder="Search..." type="search" v-model="searchTerm" class="desktop-search" />
              <!-- Button to hide this search bar -->
              <v-icon icon="mdi-close" size="22" color="#566A7F" @click="toggleSearch" />
            </div>
          </v-card-text>
        </div>

        <div class="v-card-container">
          <v-card class="table-card flexed-height">
            <!-- Search input for desktop -->
            <v-card-title>
              <v-text-field class="desktop-search mobile-hide" v-model="searchTerm" append-icon="mdi-magnify"
                label="Search..." single-line hide-details />
            </v-card-title>

            <!-- Display loader while fetching appointments -->
            <div v-if="loading" class="loader-container shift-down" style="margin-top:-5rem">
              <v-data-table :headers="headers" :items="items" :search="search" style="overflow: hidden">
                <div v-for="item in Array.from({ length: 15 }, (_, index) => ({ id: index }))">
                  <div class="header-box" v-if="item?.id === 0">
                    <div class="skeleton mh1 skeleton-text skeleton-text__body header-item appt-item" />
                    <div class="skeleton mh1 skeleton-text skeleton-text__body header-item sche-item" />
                    <div class="skeleton mh1 skeleton-text skeleton-text__body header-item cret-item" />
                    <div class="skeleton mh1 skeleton-text skeleton-text__body header-item serv-item" />
                    <div class="skeleton mh1 skeleton-text skeleton-text__body header-item loct-item" />
                    <div class="skeleton mh1 skeleton-text skeleton-text__body header-item cust-item" />
                    <div class="skeleton mh1 skeleton-text skeleton-text__body header-item staf-item" />
                    <div class="skeleton mh1 skeleton-text skeleton-text__body header-item stat-item" />
                    <div class="skeleton mh1 skeleton-text skeleton-text__body header-item deta-item" />
                  </div>
                  <div class="body-box" v-else>
                    <div class="skeleton mh1 skeleton-text skeleton-text__body header-item appt-item" />
                    <div class="skeleton mh1 skeleton-text skeleton-text__body header-item sche-item" />
                    <div class="skeleton mh1 skeleton-text skeleton-text__body header-item cret-item" />
                    <div class="skeleton mh1 skeleton-text skeleton-text__body header-item serv-item" />
                    <div class="skeleton mh1 skeleton-text skeleton-text__body header-item loct-item" />
                    <div class="mh1 header-item cust-item">
                      <div class="skeleton skeleton-text skeleton-text__body icon-box" />
                      <div class="skeleton skeleton-text skeleton-text__body left-box" />
                    </div>
                    <div class="mh1 header-item staf-item">
                      <div class="skeleton skeleton-text skeleton-text__body icon-box" />
                      <div class="skeleton skeleton-text skeleton-text__body left-box" />
                    </div>
                    <div class="mh1 header-item stat-item">
                      <div class="skeleton skeleton-text skeleton-text__body finished-box" />
                    </div>
                    <div class="mh1 header-item deta-item">
                      <div class="skeleton skeleton-text skeleton-text__body detskele-icon" />
                    </div>
                  </div>
                </div>
              </v-data-table>
            </div>

            <!-- Appointments Table -->
            <v-data-table v-else-if="!loading && items?.length > 0" :items="items" :headers="headers">
              <!-- Button to open the detail view of the respective appointment in sidebar -->
              <template v-slot:item.Details="{ item }">
                <template v-if="true">
                  <v-icon class="eye-icon" v-if="!detailLoader[item.columns.id]"
                    @click="hadleCurrentViewClick(item.columns.id)">{{ item.columns.Details
                    }}</v-icon>
                  <!-- Display loader while fetching appointment details -->
                  <v-progress-circular v-else color="#004CFF" indeterminate :width="2.5" size="17" class="ml-1" />
                </template>
              </template>

              <!-- Appointment Status -->
              <template v-slot:item.Status="{ item }">
                <span :class="getColor(item.columns.Status)">
                  {{ getStatusLabel(item.columns.Status) }}
                </span>
              </template>

              <!-- Location -->
              <template v-slot:item.Location="{ item }">
                <div>{{ item.columns.Location }}</div>
              </template>

              <!-- Services -->
              <template v-slot:item.Service="{ item, index }">
                <div style="font-weight: normal" class="item-words service-words">
                  {{ (item.columns.Service.Service) }}
                  <!-- If services are more than 1, then on hover display all services, else display the first service and remaining number of services -->
                  <div :class="`hover-words service-hovered ${index == 0 ? 'first' : ''}`"
                    v-if="item.columns.Service.AllService !== '' && item.columns.Service.AllService !== item.columns.Service.Service">
                    {{ item.columns.Service.AllService }}</div>
                </div>
              </template>

              <!-- Appointment ID (also opens the detail view of the respective appointment in sidebar) -->
              <template v-slot:item.id="{ item }">
                <div style="font-weight: normal" class="item-words bluecolored"
                  @click="hadleCurrentViewClick(item.columns.id)">
                  {{ `#${(item.value)}` }}
                </div>
              </template>

              <!-- Staffs -->
              <template v-slot:item.Staff="{ item, index }">
                <!-- If staffs are more than 1, then on hover display all staffs, else display the first staff and remaining number of staffs -->
                <div class="image-text-container" v-if="item.columns.Staff != ''">
                  <div class="circle-sect">
                    <img v-if="item.columns.imageUrl" :src="item.columns.imageUrl" class="rounded-circle  mr-3" />
                    <div v-else class="first-n-circle mr-3">{{ item.columns.Staff.Staff.at(0) }}</div>
                    <div v-if="item.columns.Staff.StaffLength > 1" class="first-n-circle all-staff-number">+{{
                      item.columns.Staff.StaffLength }}</div>
                  </div>
                  <span class="capitalize-first item-words">
                    {{ item.columns.Staff.Staff }}
                  </span>
                  <div :class="`hover-words service-hovered ${index == 0 ? 'first' : ''}`"
                    v-if="item.columns.Staff.AllStaff !== '' && item.columns.Staff.AllStaff !== item.columns.Staff.Staff">
                    {{ item.columns.Staff.AllStaff }}</div>
                </div>
                <div class="image-text-container" v-if="item.columns.Staff.Staff == ''">
                  <span> - </span>
                </div>
              </template>

              <!-- Customer -->
              <template v-slot:item.Customer="{ item }">
                <div class="image-text-container" @click="customerId = item.raw.customer_id">
                  <img v-if="item.columns.customerImageurl" :src="item.columns.customerImageurl"
                    class="rounded-circle mr-3" />
                  <div v-else class="first-n-circle mr-3">{{ item.columns.Customer.at(0) }}</div>
                  <span class="capitalize-first item-words">
                    {{ item.columns.Customer }}
                  </span>
                </div>
              </template>
            </v-data-table>

            <!-- Display message if no appointments found for the given search filters -->
            <div :class="loading && 'loading-none'" class="No-Discount"
              v-else-if="!loading && currentStaff != 'undefined' || null && currentLocation != 'undefined' || null">
              <EmptyPage image="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/no-appointment.png"
                text="No results found" subText="Try adjusting your search criteria" />
            </div>

            <!-- Display message if no appointments found on initial load -->
            <div :class="loading && 'loading-none'" class="No-Discount" v-else-if="loading">
              <EmptyPage image="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/no-appointment.png"
                text="Not Available Appointments" />
            </div>
          </v-card>
        </div>
      </div>
    </div>

    <!-- Month to Date filter sidebar -->
    <div class="side-bar-container month-sidebar" v-if="filterType === 0">
      <v-card>
        <!-- Sidebar header -->
        <div class="sidebar-header">
          <!-- Sidebar close button (Sets filterType to -1) -->
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="filterType = -1" />
          <p class="card-title-text">Appointments</p>
          <p />
        </div>
        <div class="sidebar-card-content month-sidebar-card-content">
          <div class="sidebar-card-main">
            <!-- Date Range -->
            <v-select label="Date Range" :items="['Today', 'Yesterday', '7 days', 'Month', 'Custom']" v-model="dateType"
              variant="outlined" class="select-input mb-4" @update:modelValue="dateSelection" />
            <div class="input-container">
              <!-- Start Date -->
              <v-text-field class="details-input mb-4" type="date" density="comfortable" color="#002478"
                v-model="from_date" label="Start Date" variant="outlined" />
              <!-- End Date -->
              <v-text-field class="details-input mb-4" type="date" density="comfortable" color="#002478"
                v-model="to_date" :min="from_date" label="End Date" variant="outlined" />
            </div>
          </div>
        </div>
      </v-card>
      <!-- Apply button -->
      <div class="select-service-btn-container">
        <v-btn color="#002478" class="select-service-btn" @click="getAppointment()">
          <p>Apply</p>
        </v-btn>
      </div>
    </div>

    <!-- Filters Sidebar (Staff and Location) -->
    <div class="side-bar-container filter-sidebar" v-if="filterType === 1">
      <v-card>
        <div class="sidebar-header">
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="filterType = -1" />
          <p class="card-title-text">Filters</p>
          <p />
        </div>
        <div class="sidebar-card-content">
          <div class="sidebar-card-main mt-8">
            <div v-if="locationList.length > 1">
              <!-- Location Selection -->
              <Select labelName="Location" placeholder="Select Location" :name="currentLocation?.name"
                :subName="`${currentLocation?.address_line_1 || ''} ${currentLocation?.address_line_2 || ''}`"
                @get-select="filterType = 2" :hasImage="false" />
            </div>
            <!-- Staff Selection -->
            <Select labelName="Staff" placeholder="Select Staff" :name="currentStaff?.name"
              @get-select="filterType = 3" />
          </div>
        </div>
      </v-card>
      <div class="select-service-btn-container select-service-btn_contain"
        style="flex-direction: row !important; align-items: center !important;">
        <!-- Clear All Filters Button -->
        <div class="select-service-btn select-service-btn_  btn-border red-border filter-side-bar-cancel-btn mr-4"
          @click="clearFilter()" style="height: auto;">
          <p>Cancel All</p>
        </div>
        <!-- Apply Filters Button -->
        <div color="#002478" class="select-service-btn select-service-btn_" @click="getAppointment()">
          <p>Apply</p>
        </div>
      </div>
    </div>

    <!-- Location Sidebar (To select from multiple locations) -->
    <div class="side-bar-container filter-sidebar" v-if="filterType === 2">
      <v-card>
        <div class="sidebar-header">
          <v-icon icon="mdi-arrow-left" size="24" color="#566A7F" @click="filterType = 1" />
          <p class="card-title-text">Location</p>
          <p />
        </div>
        <div class="sidebar-card-content">
          <div class="sidebar-card-main mt-8">
            <div class="textbox location_textbox cursor-pointer" v-for="loc in locationList" :key="loc.id"
              @click="selectLocation(loc)">
              <div class="d-flex align-center">
                <img src="~/assets/images/setting-icons/location.png" alt="" width="30" />
                <div class="ml-5">
                  <h3 class="capitalize-first">{{ loc?.name }}</h3>
                  <p>{{ loc?.address_line_1 }}, {{ loc?.address_line_2 }}</p>
                </div>
              </div>
              <v-icon size="26" color="#002478">mdi-chevron-right</v-icon>
            </div>
          </div>
        </div>
      </v-card>
    </div>

    <!-- Staff Sidebar (To select from multiple staffs) -->
    <div class="side-bar-container filter-sidebar filter-staff" v-if="filterType === 3">
      <v-card>
        <div class="sidebar-header">
          <v-icon icon="mdi-arrow-left" size="24" color="#566A7F" @click="filterType = 1" />
          <p class="card-title-text">Staff</p>
          <p />
        </div>
        <div class="sidebar-card-content">
          <!-- Search input for staffs -->
          <v-card-text class="search-bar-container">
            <div class="search-container">
              <input placeholder="Search Staff..." type="search" v-model="searchStaff" />
              <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
            </div>
          </v-card-text>
          <div class="sidebar-card-main mt-8 pb_5 height-res">
            <!-- Staffs list -->
            <div class="textbox location_textbox cursor-pointer" v-for="staff in staffList" :key="staff.id"
              @click="currentStaff = staff; filterType = 1;">
              <div class="d-flex align-center">
                <img v-if="staff?.image" :src="staff?.image" alt="" class="rounded-circle" />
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
    </div>

    <!-- Sort By Sidebar -->
    <div class="side-bar-container filter-sidebar" v-if="filterType === 4">
      <v-card>
        <div class="sidebar-header">
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="filterType = -1" />
          <p class="card-title-text">Sort By</p>
          <p />
        </div>
        <div class="sidebar-card-content">
          <div class="sidebar-card-main mt-8">
            <v-select label="Sort By"
              :items="['Created Date (New to old)', 'Created Date (Old to new)', 'Scheduled Date (New to old)', 'Scheduled Date (Old to new)']"
              v-model="sortBy" variant="outlined" class="select-input mb-4" />
            <v-select label="Date range" :items="['7 Days', '30 Days', '45 Days', '90 Days', 'Custom']"
              v-model="sortByDate" variant="outlined" class="select-input mb-4"
              @update:modelValue="sortDateSelection" />
            <div class="input-container">
              <v-text-field class="details-input mb-4" type="date" density="comfortable" color="#002478"
                v-model="from_date" label="Start Date" variant="outlined" />
              <v-text-field class="details-input mb-4" type="date" density="comfortable" color="#002478"
                v-model="to_date" :min="from_date" label="End Date" variant="outlined" />
            </div>
          </div>
        </div>
      </v-card>
      <div class="select-service-btn-container select-service-btn_contain"
        style="flex-direction: row !important; align-items: center !important;">
        <div color="#002478" class="select-service-btn select-service-btn_" @click="getAppointment()">
          <p>Apply</p>
        </div>
      </div>
    </div>
  </div>

  <!-- Sidebar to create new appointment -->
  <template v-if="currentView == 'new-appointment'">
    <NewAppointmentSidebar @update:sidebar-view="closeEdit" />
  </template>

  <!-- Sidebar to edit appointment -->
  <template v-if="currentView == 'edit-appointment'">
    <EditAppointmentSidebar @update:sidebar-view="closeEdit" :appointment="appointmentDetails" />
  </template>
</template>

<script setup>
import CalendarHeader from "@/components/calendar-header";
import EmptyPage from "~/components/reusable/emptyPage.vue";
import ClientMobileDetail from "~/components/reusable/ClientMobileDetail.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import { VDataTable } from "vuetify/labs/VDataTable";
import NewAppointmentSidebar from '@/components/calendar/sidebar/new-appointment.vue'
import EditAppointmentSidebar from '@/components/calendar/sidebar/edit-appointment.vue';
import Select from "@/components/select/component.vue";
import { IFilter } from "~/assets/svg/svgs";
import { useAuthStore } from "~/store/auth";
import { useToasterStore } from "~/store/toaster";
import { useLocationStore } from "@/store/location";
import { useEditClientPrevious } from "~/store/editClientPreviousPage";
import _ from "lodash";
import moment from "moment";

useHead({ title: "Appointment" });

const { getSettings } = useCalendarApi();
const editClientPreviousStore = useEditClientPrevious();
const { getAppointmentDetails } = useAppointment();
const { getAppointmentByPages } = useCalendarApi();
// const { getLocations } = useLocation();
const { getStaffByLocationId, getStaff } = useStaff();
const route = useRoute();
const authStore = useAuthStore();
const toasterStore = useToasterStore();
const locationStore = useLocationStore();
const isMobile = isMobileFun();

const showDesktopSearch = ref(false);  // State to track search input visibility
const customerId = ref(null);  // Tracks the selected customer ID for displaying client details in the ClientMobileDetail component
const items = ref([]);  // Stores the current filtered/displayed appointment data in the table
const allItems = ref([]);  // Maintains the complete unfiltered appointment data as a backup
const itemsWithTime = ref([]);  // Groups appointments by date using Lodash's groupBy function
const appointmentDetails = ref(null);  // Stores details of a specific appointment when viewing/editing
const detailLoader = ref({});  // Object tracking loading states for individual appointment detail views
const search = ref("");  // Used for general search functionality across appointments
const filterType = ref(-1);  // Controls which sidebar filter is displayed (-1: none, 0: month-to-date, 1: filters, 2: location, 3: staff, 4: sort)
// const locationList = ref([]);  // Stores all active business locations
const locationList = ref([]);  // Stores all active business locations
const currentLocation = ref(null);  // Tracks currently selected location for filtering
const staffList = ref([]);  // Stores filtered list of staff members
const allStaff = ref([]);  // Maintains complete unfiltered staff list
const currentStaff = ref("");  // Tracks currently selected staff member for filtering
const dateType = ref("7 days");  // Controls date range selection ('Today', 'Yesterday', '7 days', 'Month', 'Custom')
// Store the date range for filtering appointments
const from_date = ref("");
const to_date = ref("");
const sortBy = ref("Created Date (New to old)");  // Controls sort order ('Created Date (New to old)', 'Created Date (Old to new)', 'Scheduled Date (New to old)', 'Scheduled Date (Old to new)')
const sortByDate = ref("7 Days");  // Controls date range for sorting ('7 Days', '30 Days', '45 Days', '90 Days', 'Custom')
let isDropdownChange = false;  // Flag to prevent recursive updates when changing date dropdowns
const totalItems = ref(0);  // Tracks total number of appointments
const currentView = ref("");  // Controls which view is displayed ('new-appointment', 'edit-appointment')
const loading = ref(false);  // Tracks global loading state (when fetching appointments)
const searchTerm = ref("");  // Used for real-time filtering of appointments
const searchStaff = ref("");  // Used for filtering staff list in staff selection
// Defines the table columns and their properties for the v-data-table component
const headers = ref([
  { align: "start", key: "id", sortable: true, title: "Appointment Id" },
  { key: "Scheduled", title: "Scheduled On" },
  { key: "Created", title: "Created At" },
  { key: "Service", title: "Service" },
  { key: "Location", title: "Location" },
  { key: "Customer", title: "Customer" },
  { key: "Staff", title: "Staff" },
  { key: "Status", title: "Status" },
  { key: "Details", title: "Details" },
  { key: "imageUrl", title: "" },
  { key: "columnValue", title: "" },
]);

// Dunction to toggle visibility of search input field
const toggleSearch = () => {
  showDesktopSearch.value = !showDesktopSearch.value;
};

// Formats multiple staff names into a readable string
// Example: ['John', 'Jane', 'Bob'] -> 'John, Jane & Bob'
const formatStaffNames = (staffNames) => {
  if (staffNames.length === 2) {
    // For 2 names, join with '&'
    return staffNames.join(" & ");
  } else if (staffNames.length > 2) {
    // For 3+ names, join with commas and '&' for the last name
    return `${staffNames.slice(0, -1).join(", ")} & ${staffNames[staffNames.length - 1]}`;
  } else {
    // For single name, return as is
    return staffNames[0];
  }
};

// Handles date range selection from the date type dropdown
const dateSelection = (val) => {
  const currentDate = moment();

  // Set date range based on selected option
  if (val === "Today") {
    // Set both dates to current date
    from_date.value = currentDate.format("YYYY-MM-DD");
    to_date.value = currentDate.format("YYYY-MM-DD");
  } else if (val === "Yesterday") {
    // Set from_date to yesterday, to_date to today
    from_date.value = moment().subtract(1, "days").format("YYYY-MM-DD");
    to_date.value = currentDate.format("YYYY-MM-DD");
  } else if (val === "7 days") {
    // Set date range for last 7 days
    from_date.value = moment().subtract(7, "days").format("YYYY-MM-DD");
    to_date.value = currentDate.format("YYYY-MM-DD");
  } else if (val === "Month") {
    // Set date range from start of current month
    from_date.value = moment().startOf('month').format("YYYY-MM-DD");
    to_date.value = currentDate.format("YYYY-MM-DD");
  } else if (val === "Custom") {
    // Default custom range of 30 days
    from_date.value = moment().subtract(30, "days").format("YYYY-MM-DD");
    to_date.value = currentDate.format("YYYY-MM-DD");
  }
};

// Handles date range selection for sorting appointments
const sortDateSelection = (val) => {
  const currentDate = moment();

  // Set flag to prevent recursive updates
  isDropdownChange = true;

  // Set date range based on selected option
  switch (val) {
    case "7 Days":
      from_date.value = currentDate.subtract(7, "days").format("YYYY-MM-DD");
      to_date.value = moment().format("YYYY-MM-DD");
      break;

    case "30 Days":
      from_date.value = currentDate.subtract(30, "days").format("YYYY-MM-DD");
      to_date.value = moment().format("YYYY-MM-DD");
      break;

    case "45 Days":
      from_date.value = currentDate.subtract(45, "days").format("YYYY-MM-DD");
      to_date.value = moment().format("YYYY-MM-DD");
      break;

    case "90 Days":
      from_date.value = currentDate.subtract(90, "days").format("YYYY-MM-DD");
      to_date.value = moment().format("YYYY-MM-DD");
      break;

    case "Custom":
      // Keep existing custom date range
      break;

    default:
      // Set both dates to current date
      from_date.value = currentDate.format("YYYY-MM-DD");
      to_date.value = currentDate.format("YYYY-MM-DD");
  }

  // Reset the flag after a delay to allow reactivity to settle
  setTimeout(() => (isDropdownChange = false), 0);
};

// Initialize the default date range
sortDateSelection(sortByDate.value);

// Watcher to update dropdown to "Custom" when dates are manually changed
watch([from_date, to_date], () => {
  if (!isDropdownChange && sortByDate.value !== "Custom") {
    sortByDate.value = "Custom";
    dateType.value = "Custom"
  }
});

// Maps appointment status codes to color classes
const getColor = (status) => {
  if (status == 1) return "green";  // Confirmed appointments
  else if (status == 2) return "blue";  //  Finished appointments
  else if (status == 4) return "red";  // Canceled appointments
  else return "yellow";  // No-show appointments
};

// Maps appointment status codes to readable labels
const getStatusLabel = (status) => {
  if (status == 1) return "Confirm";
  else if (status == 2) return "Finished";
  else if (status == 4) return "Cancel";
  else return "No Show";
};

// Handles viewing appointment details and permission checks
const hadleCurrentViewClick = async (appointment_id) => {
  // Show loader for specific appointment
  detailLoader.value[appointment_id] = true;

  // Fetch appointment details
  const res = await getAppointmentDetails({
    appointment_id: appointment_id
  });
  appointmentDetails.value = res.data;

  // Get staff name from first service
  let staff = res.data.appointment_services.length > 0 ? res.data.appointment_services[0].staff.name : '';

  // Check view permissions for staff
  if (staff == authStore.user.name && !isPermissionGrantHandler("view_own_appointment")) {
    toasterStore.error({ text: "You don't have permission to view" });
    return;
  }

  // Set view to edit appointment
  currentView.value = 'edit-appointment';
  detailLoader.value[appointment_id] = false;
};

// Handles location selection and updates staff list
const selectLocation = (loc) => {
  currentLocation.value = loc;
  staffByLocation();
  filterType.value = 1;
};

// Resets all filters and refreshes data
const clearFilter = () => {
  currentLocation.value = null;
  currentStaff.value = null;
  getStaffList();
  getAppointment();
};

// Handles sidebar closure and view updates
const closeEdit = (body) => {
  currentView.value = null;
  if (body == 1) {
    // Refresh appointments after edit
    getAppointment();
  }
  if (body == 2) {
    // Switch to new appointment view
    currentView.value = 'new-appointment';
  }
};

// Fetches appointments based on current filters
const getAppointment = async () => {
  filterType.value = -1;
  loading.value = true;

  // Determine sort parameters
  let sort_by = 'created_at';
  let sort_method = 'ASC';

  // Set sort parameters based on selection
  if (sortBy.value == 'Created Date (Old to new)') {
    sort_by = 'created_at';
    sort_method = 'ASC';
  } else if (sortBy.value == 'Created Date (New to old)') {
    sort_by = 'created_at';
    sort_method = 'DESC';
  } else if (sortBy.value == 'Scheduled Date (Old to new)') {
    sort_by = 'date';
    sort_method = 'ASC';
  } else if (sortBy.value == 'Scheduled Date (New to old)') {
    sort_by = 'date';
    sort_method = 'DESC';
  }

  // Fetch appointments with filters
  const { data } = await getAppointmentByPages({
    staff: currentStaff.value,
    location_id: currentLocation.value ? currentLocation.value.id : "",
    from_date: from_date.value ? moment(from_date.value).format("YYYY/MM/DD") : "",
    to_date: to_date.value ? moment(to_date.value).format("YYYY/MM/DD") : "",
    sort_by: sort_by,
    sort_method: sort_method
  });

  loading.value = false;
  items.value = [];
  totalItems.value = data.total;

  // Process and format appointment data
  data.forEach((e) => {
    items.value.push({
      id: e.appointment_id,
      Scheduled: formatDate(
        e.appointment_services.length > 0 ? e.appointment_services[0].date + " " + e.appointment_services[0].start_time : e.date, "ddd, MMM D YYYY"
      ) + " at " + formatDate(
        e.appointment_services.length > 0 ? e.appointment_services[0].date + " " + e.appointment_services[0].start_time : e.date, "hh:mm:A"
      ),
      Created: formatDate(e.created_at, "ddd, MMM D YYYY") + " at " + formatDate(e.created_at, "hh:mm:A"),
      Service: {
        Service: e.appointment_services.length > 0 ? e.appointment_services[0].service.name + (e.appointment_services.length > 1 ? ` (+${e.appointment_services.length - 1})` : "") : "-",
        AllService: e.appointment_services.length > 0 ? formatStaffNames(e.appointment_services.map(service => service.service.name)) : "",
      },
      Location: e.location.name,
      Customer: e.customer_type === 2 || !e.customer ? "Walking Customer" : e.customer.fname + " " + e.customer.lname,
      customer_id: e.customer_id ?? "",
      Staff: {
        Staff: e.appointment_services.length > 0 ? e.appointment_services[0].staff.name + (e.appointment_services.length > 1 ? ` (+${e.appointment_services.length - 1})` : "") : "",
        AllStaff: e.appointment_services.length > 0 ? formatStaffNames(e.appointment_services.map(service => service.staff.name)) : "",
        StaffLength: e.appointment_services.length > 0 ? e.appointment_services?.length : '',
      },
      Status: e.status,
      Details: "mdi-eye",
      imageUrl: e.appointment_services.length > 0 ? e.appointment_services[0].staff.image : "",
      columnValue: "",
    });
  });

  // Store unfiltered data
  allItems.value = items.value;

  // Group appointments by date
  const dataWithTime = _.groupBy(data, (item) => item.date);
  itemsWithTime.value = { ...itemsWithTime.value, ...dataWithTime }

  // Apply permission-based filtering
  if (!isPermissionGrantHandler("view_own_appointment")) {
    items.value = items.value.filter(item => (!item.Staff.AllStaff.includes(authStore.user.name)));
  }

  if (!isPermissionGrantHandler("view_other_appointment")) {
    items.value = items.value.filter(item => (item.Staff.AllStaff.includes(authStore.user.name)));
  }
};

watch(
  () => searchTerm.value,
  () => {
    if (searchTerm.value.length > 0) {
      const keyword = searchTerm.value.toLowerCase();

      // Filter items based on 'Customer', 'Status', 'Staff', 'Service', or 'id' fields
      const filteredItems = allItems.value.filter(({ Customer, Status, Staff, Service, id }) => {
        // Check if each field exists and matches the keyword
        const customerMatch = typeof Customer === 'string' && Customer.toLowerCase().includes(keyword);
        const statusMatch = typeof Status === 'string' && Status.toLowerCase().includes(keyword);

        // Access nested 'Staff' and 'Service' objects
        const staffMatch = Staff?.Staff?.toLowerCase().includes(keyword) || Staff?.AllStaff?.toLowerCase().includes(keyword);
        const serviceMatch = Service?.Service?.toLowerCase().includes(keyword) || Service?.AllService?.toLowerCase().includes(keyword);

        // Match 'id' as a string
        const idMatch = id && id.toString().includes(keyword);

        // Return true if any of the fields match the search term
        return customerMatch || statusMatch || staffMatch || serviceMatch || idMatch;
      });

      // Update items with filtered results
      items.value = filteredItems.length > 0 ? filteredItems : [];
    } else {
      // Reset items to original data if searchTerm is empty
      items.value = allItems.value;
    }
  }
);

watch(
  () => searchStaff.value,
  () => {
    if (searchStaff.value.length > 0) {
      // Get lowercase trimmed search term
      let keyword = searchStaff.value.trim().toLowerCase();

      // Filter staff list by name
      const filteredProduct = allStaff.value.filter(({ name }) =>
        name.toLowerCase().includes(keyword)
      );

      // Update staffList with filtered results or empty array
      if (filteredProduct.length) {
        staffList.value = filteredProduct
      } else {
        staffList.value = [];
      }
    } else {
      // Reset to show all staff when search is empty
      staffList.value = allStaff.value
    }
  }
);

// Fetches and filters active locations
// const getActiveLocations = async () => {
//   const { data } = await getLocations();
//   // Filter locations with status > 0 (active locations only)
//   locationList.value = data.filter((loc) => loc.status > 0);
// };

// Fetches complete staff list
const getStaffList = async () => {
  const { data } = await getStaff();
  // Store staff data in both current and backup lists
  staffList.value = data;
  allStaff.value = data;
};

// Fetches staff members for a specific location within the current week
const staffByLocation = async () => {
  const currentDate = moment();

  // Get staff for selected location within current week's range
  const { data } = await getStaffByLocationId({
    location_id: currentLocation.value.id,
    start_date: moment(currentDate).startOf("isoWeek").format("YYYY/MM/DD"),
    end_date: moment(currentDate).endOf("isoWeek").format("YYYY/MM/DD"),
  });

  // Update staff list and reset current staff selection
  staffList.value = data;
  currentStaff.value = null;
};

// Format dates
const formatDate = (dateString, format) => {
  if (!dateString) return '';
  return moment(dateString).format(format);
};

// Handles route navigation away from appointments page
onBeforeRouteLeave((to, from, next) => {
  // If navigating to client edit page, store current page and client info for return navigation
  if (to.name === "client-edit-client-id") {
    editClientPreviousStore.url = "/appointment";
    editClientPreviousStore.clientId = customerId.value;
    next();
  } else {
    // Clear stored navigation data
    editClientPreviousStore.url = null;
    editClientPreviousStore.clientId = null;
    next();
  }
});

// Initialize component data and fetch required information
onBeforeMount(async () => {
  // Restore client ID from previous navigation if exists
  customerId.value = editClientPreviousStore.clientId;

  // Set default date range to last 7 days
  dateSelection('7 days');

  // Load locations and staff data
  // getActiveLocations();
  getStaffList();

  // Fetch appointments
  getAppointment();

  // Get application settings
  let res = await getSettings();

  // If appointment ID is in URL query, open that appointment
  if (route.query.appt && route.query.appt != '') {
    hadleCurrentViewClick(route.query.appt);
  }
});
</script>

<style scoped>
.loader-container {
  overflow: hidden;
}

.header-box,
.body-box {
  display: flex;
  width: 100%;
}

.header-item {
  flex: 1;
}

.header-item.appt-item {
  flex: 1.05;
  min-width: 150px;
}

.header-item.serv-item {
  flex: 1.1;
  min-width: 140px;
}

.header-item.loct-item {
  flex: .75;
  min-width: 110px;
}

.header-item.cust-item {
  flex: 1.3;
  min-width: 180px;
}

.body-box .cust-item,
.body-box .staf-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.body-box .stat-item {
  display: flex;
  align-items: center;
}

.body-box .header-item.cust-item .icon-box,
.body-box .header-item.staf-item .icon-box {
  height: 35px;
  width: 35px;
  border-radius: 50%;
  margin: 0 !important;
}

.body-box .header-item.cust-item .left-box,
.body-box .header-item.staf-item .left-box {
  flex: 1;
  margin: 0 !important;
}

.body-box .header-item.cust-item .left-box,
.body-box .header-item.stat-item .finished-box {
  flex: 1;
  margin: 0 !important;
}

.header-item.staf-item {
  flex: 1.4;
  min-width: 180px;
}

.header-item.stat-item {
  flex: .7;
  min-width: 100px;
}

.finished-box {
  border-radius: 35px;
  max-height: 30px;
}

.header-item.deta-item {
  flex: .7;
  min-width: 97px;
}

.header-item.cret-item {
  flex: .7;
  min-width: 130px;
}

.header-item.sche-item {
  flex: .7;
  min-width: 140px;
}

.detskele-icon {
  height: 25px;
  width: 25px;
  border-radius: 50%
}

.font-changes {
  font-size: 1rem !important;
}

.appointment-main-client {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 0.063rem solid #e2e2ea;
  padding: 1.2rem 0;
}

.appointment-main-client:last-child {
  border-bottom: none;
}

.appointment-main-client .appointment-text {
  color: #002478 !important;
  font-size: 1.1rem !important;
  font-weight: 500 !important;
}

.sidebar-header-client {
  position: absolute;
  padding: 2rem 0.8rem 1rem;
}

.info-container {
  height: auto !important;
}

.info-card {
  margin: 1rem !important;
  padding: 1.6rem 2rem !important;
}

.info-card- {
  padding-top: 1rem
}

.sidebar-card-content {
  padding-top: 0rem !important;
  height: 100vh !important;
  overflow: scroll !important;
}

.client-bar-container {
  background-color: white;
  position: absolute;
  right: 0;
  top: 0;
  height: 100vh;
  width: 40rem;
  z-index: 110;
}

.client-overlay {
  background-color: rgba(0, 0, 0, 0.6);
  position: absolute;
  right: 0;
  top: 0;
  height: 100vh;
  width: 100vw;
  z-index: 9;
}

.first-n-circle {
  min-width: calc(3rem + 4px);
  height: calc(3rem + 4px);
  border: 3px solid #ccc;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 100rem;
  background-color: #002478;
  color: white;
}

.capitalize-contianer {
  width: 3rem;
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 100rem;
  background-color: #002478;
  color: white;
}

.rounded-circle {
  height: calc(3rem + 4px);
  width: calc(3rem + 4px);
  border: 3px solid #ccc;
  padding: .1rem;
}

.capitalize-contianer h5 {
  font-size: 1.6rem;
}

.tab-container {
  display: flex;
  flex-direction: column;
  gap: 1rem
}

.desktop-hide {
  display: none;
}

:deep(.v-slide-group__next, ) {
  display: none;
}

:deep(.v-slide-group__prev) {
  display: none;
}

:deep(.v-data-table .v-table__wrapper > table > tbody > tr > td:first-child) {
  color: #1b73e8;
  text-decoration: underline;
  cursor: pointer;
}

:deep(.v-table__wrapper)::-webkit-scrollbar {
  display: block !important;
  width: 6px !important;
  height: 6px !important;
  background-color: #f1f1f1 !important;
  scrollbar-width: auto !important;
}

:deep(.v-table__wrapper)::-webkit-scrollbar-thumb {
  background: #0006;
  border-radius: 35px;
}

:deep(.v-table__wrapper)::-webkit-scrollbar-thumb:focus {
  background: #0006;
  border-radius: 35px;
}

:deep(.v-table__wrapper)::-webkit-scrollbar-track {
  background: #fff !important
}

:deep(.v-data-table .v-table__wrapper > table > tbody > tr > td:nth-child(4)) {
  color: var(--black-text-color);
  font-weight: var(--font-weight-medium);
}

:deep(.v-data-table .v-table__wrapper > table > tbody > tr > td:nth-child(6)) {
  color: var(--black-text-color);
}

:deep(.v-data-table .v-table__wrapper > table > tbody > tr > td:nth-child(7)) {
  color: var(--black-text-color);
}

.loading-none {
  display: none;
}

:deep(.loader-container) {
  margin-top: -9rem;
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

.mobile-search {
  display: none;
}

.item-words {
  position: relative;
}

.image-text-container {
  position: relative;
  cursor: pointer;
}

.hover-words {
  position: absolute;
  opacity: 0;
  scale: 0;
  transition: all 300ms ease;
  pointer-events: none;
  top: -40px;
  width: auto;
  height: auto;
  background: #000;
  color: white;
  padding: .7rem 1.2rem;
  border-radius: 10px;
  z-index: 10;
}

.hover-words.service-hovered {
  bottom: calc(100% + 7px);
  top: auto;
}

.hover-words.first {
  top: calc(100% + 10px);
  bottom: auto
}

.mobile-btn_ {
  display: none;
}

.image-text-container .remove-opac:hover {
  opacity: 0;
}

.image-text-container:hover .hover-words {
  opacity: 1 !important;
  scale: 1;
}

.service-words:hover .hover-words {
  opacity: 1 !important;
  scale: 1;
}

@media (min-width:950px) {
  :deep(thead) {
    position: sticky;
    top: 0;
    left: 0;
    width: 100%;
    height: fit-content;
    z-index: 10;
    background: white;
  }

  :deep(.v-table__wrapper) {
    height: 65vh !important;
  }

  .bluecolored {
    color: #1b73e8;
    text-decoration: none !important;
  }

  .shift-down {
    margin-top: -5rem;
    position: relative;
    top: 6rem;
    overflow: hidden;
    align-items: flex-start !important;
    justify-content: flex-start !important;
  }
}

.table-card :deep(.v-data-table-footer__items-per-page .v-input) {
  width: 8.5rem !important;
  border: 1px solid #ababab !important;
  border-radius: 4px !important;
  height: 4rem !important;
}

:deep(.table-card .v-data-table-footer__items-per-page .v-field__outline__start) {
  border: none !important;
}

:deep(.table-card .v-data-table-footer__items-per-page .v-field__outline__end) {
  border: none !important;
}

.appointment {
  display: flex;
  flex-direction: column;
}

.v-card-container {
  width: 100%;
  height: 100% !important;
  overflow: scroll;
  flex: 1 !important;
  display: flex;
  flex-direction: column;
}

@media (max-width: 950px) {
  .height-res {
    height: auto !important;
  }

  .using-flex {
    display: flex !important;
    flex-direction: column !important;
    height: 100vh !important;
  }

  .appointment-box {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .appointment {
    flex: 1;
    display: flex !important;
    flex-direction: column !important;
  }

  .flexed-height {
    flex: 1;
    height: 100%;
  }

  .v-card-container {
    flex: 1;
    position: relative;
    background-color: black
  }

  :deep(.v-table__wrapper) {
    height: calc(100vh - 235px) !important;
    overflow: auto;
  }

  :deep(thead) {
    position: sticky;
    top: -5px;
    z-index: 10;
    background: white;
  }

  .appointment {
    position: relative;
  }

  .card-container_ {
    height: calc(100vh - 10.4rem);
    padding-bottom: 4rem;
    overflow-y: scroll;
  }

  .small-btn {
    text-align: center;
    padding: 0.2rem;
    height: 2.2rem;
    border-radius: 0.3rem;
    width: 2.4rem;
  }

  .mobile-btn_ {
    display: block;
  }

  .mobile-search {
    display: block;
  }

  .full-viewinput {
    display: block;
    position: absolute;
    z-index: 1000;
    top: 0;
    left: 0;
    right: 0;
    background: white;
  }

  .mobile-hide {
    display: none;
  }

  .loader-container {
    margin-top: -9.5rem !important;
  }

  .filter-staff {
    height: calc(100vh - 0rem);
  }

  .select-service-btn_contain {
    bottom: 0 !important;
    padding: 0.3rem 1rem !important;
  }

  .filter-btns {
    position: static !important;
    display: flex !important;
    align-items: center !important;
  }

  .v-data-table {
    margin-top: 0rem !important;
  }

  :deep(.v-card-title) {
    padding: 0px !important;
  }

  .pdj {
    padding: 1rem 1rem;
    justify-content: space-between;
  }

  .m-none {
    display: none;
  }

  .v-card-text {
    padding: 0 !important;
  }

  .v-btn {
    letter-spacing: 0 !important;
  }
}
</style>
<style scoped src="../client/client.css" />
<style scoped src="../new-appointment.css" />
<style scoped src="./appointment.css" />
<style scoped>
.No-Discount {
  margin-left: 0%;
  margin-top: 15%;
  padding: 0 12rem;
}

.circle-sect {
  position: relative;
  padding-right: 15px;
}

.all-staff-number {
  position: absolute;
  top: 0;
  right: 10px;
  border: 3px solid #ccc;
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

@media (min-width:950px) {
  .appointment {
    display: flex;
    flex-direction: column;
  }

  .filter-btns {
    position: absolute;
    left: 32rem;
    padding: 1rem 0px 0 0;
    z-index: 6;
    top: -0.5rem;
    background: white;
  }

  .table-card {
    position: relative !important;
    overflow-x: hidden;
  }

  .table-card :deep(.v-card-title) {
    position: sticky !important;
    top: 0;
    background: white;
    z-index: 100;
    width: 100%;
    padding-bottom: 20px;
  }

  .loader-container :deep(.v-data-table-footer) {
    display: none;
  }

  .table-card :deep(.v-data-table-footer) {
    border-bottom-right-radius: 1rem !important;
    position: sticky;
    bottom: 0;
    width: 100%;
    border-bottom-left-radius: 1rem !important;
    background: white;
  }

  .table-card :deep(.v-table__wrapper) {
    overflow: scroll !important;
  }
}
</style>
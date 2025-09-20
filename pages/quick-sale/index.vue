<template>
  <v-app>
    <!-- Client's detail view for both mobile and desktop (only name includes Mobile, but it is for both mobile and desktop) -->
    <ClientMobileDetail v-if="clientId" :id="clientId" @resetClientId="clientId = null" />

    <!-- Main Quick Sale page wrapper -->
    <div class="main">
      <!-- Notification sidebar -->
      <NotificationSideBar :currentView="currentView" @current-view-update="currentViewHandle" />
      <!-- Quick Sale header for mobile -->
      <MobileHeader title="Quick Sale" fromPage="/setting" blank=" " />
      <!-- Calendar Header for desktop (Calendar header is not for mobile, it is for desktop only) -->
      <CalendarHeader v-on:currentView="handleCurrentView" v-if="!isMobile" />

      <!-- Appointments container -->
      <div class="appointment-container">
        <div :style="loading ? { overflow: 'hidden' } : {}" class="appointment">
          <h3 class="card-title-text pt-4 pl-4 mb-4 none">Transaction</h3>
          <v-card class="table-card">
            <v-card-title>
              <!-- Appointment search bar for mobile -->
              <div v-if="showDesktopSearch" class="mobile-search full-viewinput">
                <v-card-text style="padding: 0">
                  <div class="search-container">
                    <!-- Search input box -->
                    <input placeholder="Search" type="search" v-model="search" class="desktop-search" />
                    <!-- Button to toggle visibility of search input (in mobile only) -->
                    <v-icon icon="mdi-close" size="22" color="#566A7F" @click="toggleSearch" />
                  </div>
                </v-card-text>
              </div>

              <!-- Appointment search bar for desktop -->
              <v-text-field v-model="search" append-icon="mdi-magnify" label="Search" single-line hide-details />

              <!-- Filter buttons: Controls visibility of filter sidebars (All Time and Filters (Staff, Location)) -->
              <div class="filter-btns d-flex align-center justify-space-between">
                <v-btn variant="outlined" class="mr-4 btn-border" @click="handleCurrentView('all-time')">All
                  Time</v-btn>
                <v-btn variant="outlined" class="btn-border" @click="handleCurrentView('filter')">
                  <span>Filters</span>
                  <img src="~/assets/images/setting-icons/filter.png" alt="" width="15" />
                </v-btn>
              </div>

              <div class="d-flex" style="align-items: center; gap: 1rem">
                <!-- Button to toggle visibility of search input (in mobile only) -->
                <div class="mobile-search" @click="toggleSearch">
                  <v-icon v-if="!showDesktopSearch" icon="mdi-magnify" size="24" color="#566A7F" />
                </div>

                <!-- Button to create new sale (Controls visibility of sidebar to create new sale for all devices) -->
                <div class="sale-btn-box__">
                  <v-btn class="sale_btn" @click="handleCurrentView('new-sale')">New Sale</v-btn>
                </div>
              </div>
            </v-card-title>

            <!-- Loading Skeleton -->
            <div v-if="loading" class="loader-container shift-down" style="margin-top:-5rem">
              <v-data-table :headers="headers" :items="items" :search="search">
                <div v-for="item in Array.from({ length: 15 }, (_, index) => ({ id: index }))">
                  <div class="header-box" v-if="item?.id === 0">
                    <div class="box-item sale_id-box skeleton mh1 skeleton-text skeleton-text__body" />
                    <div class="box-item client-box  skeleton mh1 skeleton-text skeleton-text__body" />
                    <div class="box-item stat-box skeleton mh1 skeleton-text skeleton-text__body" />
                    <div class="box-item sale_by-box  skeleton mh1 skeleton-text skeleton-text__body" />
                    <div class="box-item sale_date-box skeleton mh1 skeleton-text skeleton-text__body" />
                    <div class="box-item loct-box skeleton mh1 skeleton-text skeleton-text__body" />
                  </div>
                  <div class="body-box" v-else>
                    <div class="box-item sale_id-box skeleton mh1 skeleton-text skeleton-text__body" />
                    <div class="box-item client-box  mh1">
                      <div class="skeleton skeleton-text skeleton-text__body icon-box" />
                      <div class="skeleton skeleton-text skeleton-text__body left-box" />
                    </div>
                    <div class="box-item stat-box mh1">
                      <div class="skeleton skeleton-text skeleton-text__body status-card" />
                    </div>
                    <div class="box-item sale_by-box  mh1">
                      <div class="skeleton skeleton-text skeleton-text__body icon-box" />
                      <div class="skeleton skeleton-text skeleton-text__body left-box" />
                    </div>
                    <div class="box-item sale_date-box skeleton mh1 skeleton-text skeleton-text__body" />
                    <div class="box-item loct-box skeleton mh1 skeleton-text skeleton-text__body" />
                  </div>
                </div>
              </v-data-table>
            </div>

            <!-- Display empty page when no appointments found for the given search criteria -->
            <div :class="loading && 'loading-none'" class="No-Discount"
              v-if="items?.length === 0 && !loading && (currentLocation !== 'undefined' || currentStaff !== 'undefined')">
              <EmptyPage image="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/apptno.png"
                text="No results Found" subText="Try adjusting your search criteria" />
            </div>

            <!-- Appointments table -->
            <v-data-table v-else-if="!loading" :headers="headers" :items="items" :search="search" class='border-fixes'>
              <!-- Client name with its avatar -->
              <template v-slot:item.Client="{ item }">
                <div class="ai-c col-g1 imgCircle" @click="handleClientClick(item.columns.Client.id)">
                  <!-- If client has an image, display it, else if the client is a guest, display a user icon, else display the first letter of the client's name -->
                  <img v-if="item.columns.Client.image" :src="item.columns.Client.image" class="client-image" />
                  <div v-else class="client-name-fname-con">
                    <template v-if="item.columns.Client.name.includes('Guest')">
                      <UserIcon width="2rem" height="2rem" />
                    </template>
                    <h4 v-else>{{ item.columns.Client.name.toUpperCase()[0] }}</h4>
                  </div>
                  <!-- Client name -->
                  <p class="item-words">
                  <div :class="`truncate-words `">{{ item.columns.Client.name }} </div>
                  </p>
                </div>
              </template>

              <!-- Location -->
              <template v-slot:item.Location="{ item }">
                <div class="item-words">
                  <div :class="`truncate-words `">{{ item.columns.Location }}</div>
                </div>
              </template>

              <!-- Status: Paid or Unpaid -->
              <template v-slot:item.Status="{ item }">
                <span :class="getColor(item.columns.Status)">
                  {{ item.columns.Status }}
                </span>
              </template>

              <!-- Image of the person who made the sale -->
              <template v-slot:item.Sale="{ item }">
                <div class="d-flex ai-c col-g1">
                  <img v-if="item.columns.Sale.image" :src="item.columns.Sale.image" />
                  <div v-else class="client-name-fname-con">
                    <h4>{{ item.columns.Sale.at() }}</h4>
                  </div>
                  <p class="staff-name item-words">
                  <div :class="`truncate-words `">{{ item.columns.Sale }}</div>
                  </p>
                </div>
              </template>

              <!-- Sale Id -->
              <template v-slot:item.id="{ item }">
                <!-- Display the sale detail by clicking on the id (opens sale-details sidebar) -->
                <div class="cursor-pointer quick-id" @click="() => {
                  SelectedId = item.columns.id;
                  handleCurrentView('sale-details');
                }" />
                <div class="cursor-pointer quick-id new-quick-link" @click="() => {
                  SelectedId = item.columns.id;
                  handleCurrentView('sale-details');
                }">
                  #{{ item.columns.id }}
                </div>
              </template>

              <!-- Message if no data is available -->
              <template v-slot:no-data>
                <div class="no-data-container" v-if="!loading">
                  <h3>No sale is available</h3>
                </div>
              </template>
            </v-data-table>

            <!-- If there are no sales in the fetched request, display empty pge with a message -->
            <div :class="loading && 'loading-none'" class="No-Discount" v-else-if="items?.length === 0 && !loading">
              <EmptyPage image="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/empty-cart.png"
                text="No Data Found" />
            </div>
          </v-card>
        </div>
      </div>

      <!-- Sidebar to apply time filter to fetch sales in the applied time range filter -->
      <AllTimeSideBar :currentView="currentView" @current-view-update="allTimeFilterResponse" />
      <!-- Filter sidebar to fetch sales for the applied staff and location filter -->
      <Filter :currentView="currentView" @current-view-update="allTimeFilterResponse" />
      <!-- Sidebar to create new sale -->
      <NewSaleSideBar :currentView="currentView" @current-view-update="handleCurrentView" />
      <!-- Sidebar to view sale details -->
      <UnifiedInvoice @current-view-update="handleCurrentView" :currentView="currentView" :saleId="SelectedId" />
    </div>
  </v-app>
</template>

<script setup>
import moment from "moment";
import ClientMobileDetail from "~/components/reusable/ClientMobileDetail.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import { VDataTable } from "vuetify/labs/VDataTable";
import AllTimeSideBar from "../../components/quick-sale/sidebar/all-time.vue";
import NewSaleSideBar from "../../components/quick-sale/sidebar/new-sales.vue";
import Filter from "../../components/quick-sale/sidebar/filter.vue";
import NotificationSideBar from "@/components/reusable/sidebar/notification.vue";
import EmptyPage from "~/components/reusable/emptyPage.vue";
import UnifiedInvoice from '../../components/quick-sale/sidebar/unified-invoice.vue'
import { isMobileFun } from "@/utils/isMobile";
import { useAuthStore } from "~/store/auth";
import UserIcon from '@/assets/svg/user.vue'
import { useAppintmentStore } from "@/store/appointment";
import { useEditClientPrevious } from "~/store/editClientPreviousPage";

useHead({ title: "Quick Sale" });  // Set the page title

const editClientPreviousStore = useEditClientPrevious();
const isMobile = isMobileFun();
const authStore = useAuthStore();
const apptStore = useAppintmentStore();
const search = ref("");  // State to track the search input for sales
const showDesktopSearch = ref(false);  // State to track search input visibility
const currentView = ref("quick-sale");  // State to track the current view (which sidebar/section is displayed, Initial view is the main Quick Sale table)
const SelectedId = ref(null);  // Stores the ID of the selected sale to pass it to the UnifiedInvoice component when the user clicks on the sale ID
const loading = ref(false);  // Controls the loading state while fetching and displaying sales data
const clientId = ref();  // State to track the ID of selected client and visibility of the client details sidebar
const items = ref([]);  // State to store the fetched sales data
const currentStaff = ref("");  // State to track the selected staff for filtering sales
const currentLocation = ref(null);  // State to track the selected location for filtering sales
const from_date = ref(moment().subtract(7, 'days').format("YYYY-MM-DD"));  // State to track the start date for filtering sales
const to_date = ref(moment().format("YYYY-MM-DD"));  // State to track the end date for filtering sales
const prevFilters = reactive({
  staff: null,
  location: null,
  from_date: null,
  to_date: null,
});

// Headers for the sales table
const headers = [
  { align: "start", key: "id", sortable: true, title: "Sale #" },
  { key: "Client", title: "Client" },
  { key: "Status", title: "Status" },
  { key: "Sale", title: "Sale By" },
  { key: "SaleDate", title: "Sale Date" },
  { key: "Location", title: "Location" },
];

// Function to toggle search input visibility
const toggleSearch = () => {
  showDesktopSearch.value = !showDesktopSearch.value;
};

// Function to get color based on sale's Status
const getColor = (Status) => {
  return Status === "Completed" || Status === "Paid" ? "green" : "yellow";
};

// Setter function for clientId to set the selected client ID and show the client details sidebar
const handleClientClick = (id) => {
  clientId.value = id;
};

// Set the current view to the provided 'params' value (new view)
const handleCurrentView = (params) => {
  // Special case: refresh sales data and return to main table view
  if (params == 'quick-sale-update') {
    getQuickSale();
    currentView.value = 'quick-sale';
  } else {
    currentView.value = params;
  }
};

// Method to handle filter responses and update the view
// const allTimeFilterResponse = (params) => {
//   if (params["type"] === 1) {
//     from_date.value = params["from_date"];
//     to_date.value = params["to_date"];
//   } else {
//     currentLocation.value = params["location"];
//     currentStaff.value = params["staff"];
//   }
//   getQuickSale();  // Fetch sales data based on the applied filters
//   // Update the current view based on the filter parameters
//   handleCurrentView(params["view"]);
// };
const allTimeFilterResponse = (params) => {
  let hasChanged = false;

  if (params["type"] === 1) {
    if (
      from_date.value !== params["from_date"] ||
      to_date.value !== params["to_date"]
    ) {
      from_date.value = params["from_date"];
      to_date.value = params["to_date"];
      hasChanged = true;
    }
  } else {
    if (
      (currentLocation.value?.id || null) !== (params["location"]?.id || null) ||
      (currentStaff.value?.id || null) !== (params["staff"]?.id || null)
    ) {
      currentLocation.value = params["location"];
      currentStaff.value = params["staff"];
      hasChanged = true;
    }
  }

  // Check against previous filters
  if (
    prevFilters.staff?.id !== currentStaff.value?.id ||
    prevFilters.location?.id !== currentLocation.value?.id ||
    prevFilters.from_date !== from_date.value ||
    prevFilters.to_date !== to_date.value
  ) {
    // Update previous filters
    prevFilters.staff = currentStaff.value;
    prevFilters.location = currentLocation.value;
    prevFilters.from_date = from_date.value;
    prevFilters.to_date = to_date.value;

    getQuickSale();  // Only fetch if filters actually changed
  }

  handleCurrentView(params["view"]);
};


// Function to get sales data
const getQuickSale = async () => {
  loading.value = true;
  const { getQuickSaleList } = useQuickSale();

  // Set current staff based on permission to view other sales
  currentStaff.value = isPermissionGrantHandler('view_other_sale') ? currentStaff.value : authStore.user.staff;

  // API call with filtered parameters
  var res = await getQuickSaleList({
    staff: currentStaff.value ? currentStaff.value.id : "",
    location_id: currentLocation.value ? currentLocation.value.id : "",
    from_date: from_date.value ? moment(from_date.value).format("YYYY/MM/DD") : "",
    to_date: to_date.value ? moment(to_date.value).format("YYYY/MM/DD") : "",
  });

  loading.value = false;
  items.value = [];

  // Transform API response data into display format
  if (res.data.length > 0) {
    res.data.map((el) => {
      items.value.push({
        id: el.id,
        type: el.customer ? 0 : 1,
        Client: el.customer ? el.customer : { name: "Guest User", image: '' },
        Status: el.payment_status == 1 ? "Paid" : "Pending",
        Sale: el.sales_by != null ? (el.sales_by == 0 ? 'Frontend Booking' : el.sales_by) : authStore.user.name,
        SaleDate: moment(el.created_at).format("ddd, MMM D YYYY") + " at " + moment(el.created_at).format("hh:mm A"),
        Location: el.location.name,
      });
    });
  }
};

// Watch for mobile view changes and update current view accordingly
watch(isMobile, (newValue) => {
  if (isMobile.value) {
    currentView.value = "new-sale";
  } else {
    currentView.value = "quick-sale";
  }
});

// Handle route navigation and store client editing state
onBeforeRouteLeave((to, from, next) => {
  if (to.name === "client-edit-client-id") {
    // Store previous route info for client editing
    editClientPreviousStore.url = "/quick-sale";
    editClientPreviousStore.clientId = clientId.value;
    next();
  } else {
    // Clear previous route info
    editClientPreviousStore.url = null;
    editClientPreviousStore.clientId = null;
    next();
  }
});

onMounted(async () => {
  // Restore client ID from store if exists
  clientId.value = editClientPreviousStore.clientId;

  // Handle appointment checkout navigation
  if (apptStore.action == 'checkout-appt') {
    handleCurrentView('new-sale');
  }
  getQuickSale();  // Fetch initial sales data
});
</script>

<style scoped>
.mobile-search {
  display: none;
}

.appointment-main-client {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 0.063rem solid #e2e2ea;
  padding: 1.2rem 0;
}

.new-quick-link {
  color: #1b73e8;
}

.new-quick-link:hover {
  color: #1b73e8 !important;
}

.appointment-main-client:last-child {
  border-bottom: none;
}

.appointment-main-client .appointment-text {
  color: #002478 !important;
  font-size: 1.1rem !important;
  font-weight: 500 !important;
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

.sidebar-header-client {
  position: absolute;
  padding: 2rem 0.8rem 1rem;
}

.client-overlay {
  background-color: rgba(0, 0, 0, 0.6);
  position: fixed;
  right: 0;
  top: 0;
  height: 100vh;
  width: 100vw;
  z-index: 100;
}

:deep(.loader-container) {
  margin-top: -9rem;
}

:deep(.v-data-table-header__content span) {
  font-size: 1.4rem !important;
}

.no-data-container h3 {
  font-size: 1.6rem;
}

.client-image {
  height: 3rem;
  width: 3rem;
  border-radius: 100%;
}

.sale-btn-box__ {
  position: absolute;
  right: 1.5rem;
  top: 0.5rem;
}

.client-name-fname-con {
  min-width: 3rem;
  height: 3rem;
  max-width: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 100rem;
  background-color: #002478;
  color: white;
}

.client-name-fname-con h4 {
  font-size: 1.5rem;
}

:deep(.v-table__wrapper) {
  height: auto !important;
  min-height: 65vh;
}

.hover-words {
  position: absolute;
  opacity: 0;
  transition: all 300ms ease;
  pointer-events: none;
  top: 0;
  left: 0;
  width: 100%;
}

.imgCircle {
  cursor: pointer;
  display: grid;
  grid-template-columns: 0fr 2fr;
}

:deep(.v-slide-group__next, ) {
  display: none;
}

:deep(.v-slide-group__prev) {
  display: none;
}

@media (min-width:950px) {
  .table-card {
    position: relative !important;
    overflow: scroll;
  }

  .table-card :deep(thead) {
    position: sticky;
    top: 60px;
    z-index: 10;
    background: white;
  }

  .appointment {
    display: flex;
    flex-direction: column;
  }

  .filter-btns {
    position: absolute;
    left: 32rem;
    padding: 1rem 0px 0 0;
    z-index: 6;
    top: -0.5rem !important;
    background: white;
  }

  .table-card {
    position: relative !important;
    overflow: scroll;
  }

  .table-card :deep(.v-card-title) {
    position: sticky !important;
    top: 0;
    background: white;
    z-index: 100;
    width: 100%;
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
    overflow: visible !important;
  }

  .item-words {
    position: relative;
  }

  .truncate-words.remove-opac {
    opacity: 1;
    transition: all 300ms ease;
  }

  .item-words .remove-opac:hover {
    opacity: 0;
  }

  .item-words:hover .hover-words {
    opacity: 1;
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

@media (max-width: 950px) {
  .full-viewinput {
    display: block;
    position: absolute;
    z-index: 1001;
    top: 0;
    left: 0;
    right: 0;
    background: white;
  }

  .mobile-search {
    display: block;
  }

  .filter-btns {
    position: static !important;
    width: fit-content !important;
  }

  .table-card :deep(.v-input) {
    display: none;
  }

  .v-card-title {
    display: flex;
    gap: 1rem;
    justify-content: space-between;
    align-items: center;
  }

  .sale-btn-box__ {
    position: static;
  }

  .shift-down {
    margin-top: -5rem;
    position: relative;
    top: 6rem;
    overflow: hidden;
    align-items: flex-start !important;
    justify-content: flex-start !important;
  }

  :deep(.loader-container) {
    margin-top: -3rem;
  }

  :deep(.v-data-table-footer) {
    position: sticky;
    width: 100%;
    bottom: 4.7rem;
    border-bottom-right-radius: 0 !important;
    border-bottom-left-radius: 0 !important;
    background-color: var(--card-background-color);
    padding: 0.5rem 0;
  }

  :deep(.v-table__wrapper) {
    height: calc(100vh - 15rem);
    overflow-y: scroll !important;
    padding-bottom: 4rem;
  }

  .sale-btn-box__ {
    z-index: 1000;
    right: 1rem;
    top: 5.5rem;
  }

  .imgCircle {
    grid-template-columns: 1fr 1fr;
  }
}

.No-Discount {
  margin-left: 0%;
  margin-top: 15%;
  padding: 0 12rem;
}

:deep(.v-data-table-footer__info) {
  display: block !important;
  font-size: 15px;
}

:deep(.v-data-table-footer__items-per-page) {
  font-size: 15px;
}
</style>

<style scoped src="../client/client.css" />
<style scoped src="../new-appointment.css" />
<style scoped src="../appointment/appointment.css" />
<style scoped src="./quick-sale.css" />
<style scoped>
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
    overflow: scroll;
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
    overflow: visible !important;
  }
}
</style>
<style scoped>
.service_list {
  margin: 0 !important;
}

@media (max-width:950px) {
  .main {
    display: flex;
    flex-direction: column
  }

  .appointment-container {
    flex: 1;
    overflow: hidden;
  }

  .appointment {
    height: 100%;
    overflow: hidden;
  }

  .table-card {
    overflow: hidden;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  :deep(.v-data-table) {
    overflow: scroll;
    height: calc(100% - 55.25px);
    position: relative !important;
  }

  :deep(.v-table__wrapper) {
    height: calc(100vh - 235px) !important;
    padding-bottom: 0rem;
    overflow: visible;
  }

  :deep(thead) {
    position: sticky !important;
    top: -1px;
  }

  :deep(.v-data-table-footer) {
    bottom: 0;
    left: 0;
    position: fixed !important;
    z-index: 999;
  }
}
</style>
<style scoped>
.body-box,
.header-box {
  display: flex;
  width: 100%;
  gap: 10px;
}

.box-item {
  flex: 1;
  height: 4rem;
}

.sale_id-box {
  flex: .4;
  min-width: 70px;
}

.client-box {
  flex: .85;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-left: .6rem;
  min-width: 150px;
}

.stat-box {
  flex: .45;
  display: flex;
  align-items: center;
  min-width: 90px;
}

.status-card {
  height: 30px;
  width: 80px;
  padding: 0.5rem 1rem;
  border-radius: 3.2rem;
}

.sale_by-box {
  flex: .6;
  display: flex;
  align-items: center;
  gap: 1rem;
  min-width: 140px;
}

.sale_date-box {
  flex: 1.15;
  min-width: 250px;
}

.loct-box {
  flex: .6;
  min-width: 120px;
}

.icon-box {
  height: 35px;
  width: 35px;
  border-radius: 50%;
  margin: 0 !important;
}

.left-box {
  flex: 1;
  margin: 0 !important;
}
</style>
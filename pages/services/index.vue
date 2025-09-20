<template>
  <div class="main">
    <div>
      <!-- Calendar Header for desktop -->
      <CalendarHeader v-if="!isMobile" />
      <div class="card-container res-container">
        <!-- Left side card: Services List (Desktop) -->
        <v-card class="card-left none service-items-box">
          <!-- Services header with count and location selector -->
          <div class="items-box-title ">
            <div class="d-flex align-center justify-space-between ">
              <div class="card-title-text">Services
                <div class="-round-indicator">
                  <!-- Number of services indicator -->
                  <span class="-round-indicator-text">
                    {{ filteredServiceCategoryWithServices.flatMap((cat) => cat.services).length }}
                  </span>
                </div>
              </div>

              <!-- Location selector dropdown -->
              <div class="service">
                <div class="cal-location-container">
                  <LocationModal @getSelectedLoctionEmit="getSelectedLoctionEmit" />
                </div>
              </div>
            </div>
          </div>

          <!-- Search bar for services -->
          <v-card-text class="v-search-input">
            <div class="search-container mt-4">
              <input placeholder="Search..." type="search" v-model="searchTerm" />
              <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
            </div>
          </v-card-text>

          <!-- Loading Skeleton while fetching services -->
          <div v-if="serviceLoading" class="ph-1 pv-1">
            <div v-for="item in Array.from({ length: 12 }, (_, index) => ({
              id: index,
            }))" class="skeleton skeleton-text skeleton-text__body" />
          </div>

          <!-- Services List Container -->
          <div v-else class="left-card-container">
            <div class="client-list-container px_services">
              <v-list-item class="client-list-item" v-if="serviceCategoryWithServices.length === 0">
                <div class="client-list">
                  <div class="client-info">
                    <h3 class="client-name">No Service Found</h3>
                  </div>
                </div>
              </v-list-item>

              <!-- All Services category option -->
              <v-list-item class="client-list-item" v-ripple v-if="serviceCategoryWithServices.length"
                :class="filteredServiceCategoryWithServicesIndexValue?.length === 0 && 'left-list-selected'"
                @click="filteredServiceCategoryWithServicesIndexValue = []">
                <div class="client-list">
                  <div class="client-info">
                    <h3 class="client-name">
                      All Services
                      <div class="-round-indicator">
                        <!-- Total services count indicator -->
                        <span class="-round-indicator-text">
                          {{
                            filteredServiceCategoryWithServices.flatMap((cat) => cat.services).length
                          }}
                        </span>
                      </div>
                    </h3>
                  </div>
                </div>
              </v-list-item>

              <!-- Service Categories List -->
              <v-list-item :class="item?.id === selectedService &&
                filteredServiceCategoryWithServicesIndexValue.length > 0 &&
                'left-list-selected'
                " class="client-list-item" v-ripple v-for="(item, index) in filteredServiceCategoryWithServices"
                :key="item.id" @click="filteredByIndexServiceCategoryWithServices(index, item)">
                <div class="client-list">
                  <div class="client-info">
                    <h3 class="client-name">
                      <div class="capitalize-first">{{ item.name }}</div>
                      <div class="-round-indicator">
                        <span class="-round-indicator-text">
                          {{ item.services.length }}
                        </span>
                      </div>
                    </h3>
                  </div>
                </div>
              </v-list-item>
            </div>
          </div>

          <!-- Add service/category button -->
          <v-btn class="fab-icon__" color="#002478" @click="changeIcon">
            <v-icon>{{ currentIcon }}</v-icon>
          </v-btn>
        </v-card>

        <!-- Right side card: Services Details -->
        <v-card class="card-right block">
          <!-- Mobile header with service count -->
          <MobileHeader title="Services" toPage="/setting" customStyle="margin-right:2rem" :count="filteredServiceCategoryWithServices
            .map(item => item.services.length)
            .reduce((sum, length) => sum + length, 0)" />

          <!-- Location selector for mobile -->
          <div v-if="isMobile" class="location-modal-mobile">
            <LocationModal class="my-loc" @getSelectedLoctionEmit="getSelectedLoctionEmit" />
          </div>

          <!-- Search bar for mobile -->
          <v-card-text class="search-container-mobile">
            <div class="search-container mt-4">
              <input placeholder="Search service" type="search" v-model="searchTerm" />
              <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
            </div>
          </v-card-text>

          <!-- All Services header for desktop -->
          <div class="card-title-text table-heading main-head none"
            v-if="!filteredServiceCategoryWithServicesIndexValue.length">
            All Services
            <div class="-round-indicator">
              <span class="-round-indicator-text">
                {{ filteredServiceCategoryWithServices.flatMap((cat) => cat.services).length }}
              </span>
            </div>
          </div>

          <!-- Loading Skeleton for services details -->
          <div v-if="serviceLoading" class="ph-1 pv-1">
            <div v-for="item in Array.from({ length: 12 }, (_, index) => ({
              id: index,
            }))" class="skeleton skeleton-text skeleton-text__body" />
          </div>

          <!-- Services Details Display -->
          <div v-else class="service-main">
            <div class="table-inner">
              <!-- Service Categories with their services -->
              <div class="service-container" v-for="(
                  categoryWithService, index
                ) in filteredServiceCategoryWithServicesIndexValue.length
                      ? filteredServiceCategoryWithServicesIndexValue
                      : filteredServiceCategoryWithServices" :key="categoryWithService.id">

                <!-- Category header with service count -->
                <div class="card-title-text table-heading service-name__title">
                  <div class="capitalize-first">
                    {{ categoryWithService.name }}
                  </div>

                  <div class="-round-indicator">
                    <span class="-round-indicator-text">
                      {{ categoryWithService.services.length }}
                    </span>
                  </div>
                </div>

                <!-- Services list within category -->
                <div class="resource-table">
                  <div class="service-box-" v-for="item in categoryWithService.services" :key="item.id">
                    <!-- Service row with basic info -->
                    <div v-ripple :style="`border-left:.3rem solid ${categoryWithService?.color};padding-left:1rem`"
                      @click="handleServiceClick(item)" class="service-row_">
                      <div class="service-pricing_">
                        <div class="service-name">
                          <div class="capitalize-first">{{ item.name }}</div>
                        </div>
                        <!-- Service duration or options count -->
                        <div class="fz-mob fz-sm service-mins service-text-">
                          {{
                            item.price_options.length > 1
                              ? `(${item.price_options.length}) options`
                              : `${item.price_options[0]?.duration ?? 0} mins`
                          }}
                        </div>
                      </div>
                      <!-- Service price and expand arrow -->
                      <div class="service-price-arrow">
                        <div class="fz-mob from_pricing service-price-"
                          style="color: #002478; justify-content: flex-end">
                          {{ item.price_options.length > 1 ? "From" : "" }}
                          {{ businessState?.currency }}{{ sortedByPriceValue(item) }}
                        </div>
                        <!-- Expand/collapse arrow for multiple options -->
                        <div v-if="item?.price_options?.length > 1" class="jc-fs fz-mob ai-c service-list__"
                          style="flex: 0">
                          <v-icon>
                            {{ serviceSelected !== item?.id ? "mdi-chevron-down" : "mdi-chevron-up" }}
                          </v-icon>
                        </div>
                      </div>
                    </div>

                    <!-- Expanded price options -->
                    <div v-ripple @click="
                      isPermissionGrantHandler('edit_service') ? navigateTo(`/services/edit-services/${item.id}`) : ''"
                      v-if="serviceSelected === item?.id" v-for="pricing_item in item?.price_options"
                      class="pricing_options_row">
                      <div class="service-pricing_">
                        <div class="service-name drop-down-service capitalize-first">
                          {{ pricing_item?.fullName }}
                        </div>
                        <div class="fz-sm service-text- drop-down-service-text">
                          {{ pricing_item?.duration }}
                          min
                        </div>
                      </div>
                      <div class="flex-0 drop-down-price text-end--">
                        {{ businessState?.currency }}{{ pricing_item?.price }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div style="height: 15vh" />
            </div>
          </div>
        </v-card>

        <!-- Add Service/Category Dropdown Menu -->
        <div class="dropdown"
          v-if="isPermissionGrantHandler('add_service_category') || isPermissionGrantHandler('add_service')">
          <!-- Overlay for dropdown -->
          <div class="overlay-fab-icon" @click="changeIcon" v-show="hide" />

          <!-- Dropdown menu card -->
          <div class="card_contain__" v-if="hide">
            <v-card class="mx-auto" max-width="300">
              <v-list v-if="isPermissionGrantHandler('add_service_category')">
                <NuxtLink to="/services/add-category">
                  <img src="~/assets/images/setting-icons/add-on-icon.png" width="22" />
                  Add Category
                </NuxtLink>
              </v-list>
              <!-- Add Service option -->
              <v-list v-if="isPermissionGrantHandler('add_service')">
                <NuxtLink to="/services/add-services">
                  <img src="~/assets/images/setting-icons/service.png" width="22" />
                  Add Services
                </NuxtLink>
              </v-list>
              <!-- Disabled Add Category option -->
              <v-list v-if="!isPermissionGrantHandler('add_service_category')" style="background-color: grey">
                <NuxtLink>
                  <img src="~/assets/images/setting-icons/add-on-icon.png" width="22" />
                  Add Category
                </NuxtLink>
              </v-list>
              <!-- Disabled Add Service option -->
              <v-list v-if="!isPermissionGrantHandler('add_service')" style="background-color: grey">
                <NuxtLink>
                  <img src="~/assets/images/setting-icons/service.png" width="22" />
                  Add Services
                </NuxtLink>
              </v-list>
            </v-card>
          </div>
        </div>
      </div>

      <!-- Mobile Add Button -->
      <v-btn v-if="isMobile" class="fab-icon__" style="left: 90%" color="#002478" @click="changeIcon">
        <v-icon>{{ currentIcon }}</v-icon>
      </v-btn>
    </div>
    <!-- Service Modal Component -->
    <ServiceModal />
  </div>
</template>

<script>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import { isMobileFun } from "@/utils/isMobile";

export default {
  components: {
    MobileHeader,
  },
  data() {
    return {
      hide: false,  // Controls visibility of add service/category menu
      isMobile: isMobileFun(),  // Tracks mobile viewport state
      currentIcon: "mdi-plus",  // Controls FAB icon state (plus/close)
    };
  },
  methods: {
    // Toggles the visibility of the dropdown menu
    showDropdown() {
      this.hide = !this.hide;
    },
    // Toggles FAB icon and triggers dropdown visibility
    changeIcon() {
      if (this.currentIcon === "mdi-plus") {
        this.currentIcon = "mdi-close";
      } else {
        this.currentIcon = "mdi-plus";
      }
      this.showDropdown();
    },
  },
};
</script>

<script setup>
import LocationModal from "@/components/reusable/location-modal.vue";
import ServiceModal from "@/components/service/sidebar.vue";
import { useLocationStore } from "@/store/location";
const { getServiceCategoryWithServices } = useService();
const locationStore = useLocationStore();

const businessState = ref('');  // Store business configuration including currency
const serviceCategoryWithServices = ref([]);  // Stores all service categories with their services
const filteredServiceCategoryWithServices = ref([]);  // Filtered service categories based on search/location
const allFilteredServiceCategoryWithServices = ref([]);  // Backup of filtered services for search
const filteredServiceCategoryWithServicesIndexValue = ref([]);  // Currently selected category's services
const filteredServicesBySearch = ref([]);  // Search results
const selectedLocationId = ref(1);  // Currently selected location ID
const selectedService = ref(1);  // Currently selected service ID
const searchTerm = ref("");  // Search input value
const serviceSelected = ref();  // Currently expanded service in the list
const serviceLoading = ref(false);  // Loading state for service data

useHead({ title: "Services" });

// Handle location selection from location modal
const getSelectedLoctionEmit = (data) => {
  selectedLocationId.value = data;
  locationStore.locationId = selectedLocationId.value;
};

// Handle service click events - expands service details or navigates to edit
const handleServiceClick = (item) => {
  if (
    item.price_options.length <= 1 &&
    isPermissionGrantHandler("edit_service")
  ) {
    navigateTo(`/services/edit-services/${item.id}`);
  } else if (serviceSelected.value === item?.id) {
    serviceSelected.value = -1;
  } else {
    serviceSelected.value = item?.id;
  }
};

// Filter services based on selected location
const filteredServicesByLocationIdHandler = (data, locationId) =>
  data
    .filter((item) =>
      item.services.some((service) =>
        service.locations.some((location) => location.id === locationId)
      )
    )
    .map((item) => ({
      ...item,
      services: item.services.filter((service) =>
        service.locations.some((location) => location.id === locationId)
      ),
    }));

// Watch for changes in search term or location selection
watch(
  () => searchTerm.value || selectedLocationId.value,
  () => {
    if (searchTerm.value.length > 0) {
      // Filter services based on search term
      filteredServicesBySearch.value = allFilteredServiceCategoryWithServices.value.filter(
        (item) =>
          item.name.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
          item.services.some((service) =>
            service.name.toLowerCase().includes(searchTerm.value.toLowerCase())
          )
      );

      filteredServiceCategoryWithServices.value = filteredServicesBySearch.value.length
        ? filteredServicesBySearch.value
        : [];
    } else {
      // Reset to show all services when search is empty
      filteredServicesBySearch.value = [];
      filteredServiceCategoryWithServices.value = allFilteredServiceCategoryWithServices.value;
    }
  }
);

// Get lowest price from service price options
const sortedByPriceValue = (item) => {
  if (!item.price_options.length) {
    return 0;
  }
  const sortedValue = item.price_options?.sort((a, b) => a.price - b.price);
  return sortedValue[0].price;
};

// Filter services by selected category
const filteredByIndexServiceCategoryWithServices = (index, item) => {
  selectedService.value = item?.id;
  filteredServiceCategoryWithServicesIndexValue.value = new Array(
    filteredServiceCategoryWithServices.value[index]
  );
};

// Initialize component data
onBeforeMount(async () => {
  serviceLoading.value = true;
  // Fetch service categories and their services
  const { data } = await getServiceCategoryWithServices();
  serviceLoading.value = false;
  serviceCategoryWithServices.value = data;
  selectedLocationId.value = locationStore.locationId;

  // Filter services based on selected location
  filteredServiceCategoryWithServices.value = filteredServicesByLocationIdHandler(
    serviceCategoryWithServices.value,
    selectedLocationId.value
  );
  allFilteredServiceCategoryWithServices.value = filteredServiceCategoryWithServices.value;

  // Get business configuration from localStorage
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
});
</script>

<style scoped src="../client/client.css" />
<style scoped src="../setting/resource/resource.css" />
<style scoped src="./services.css" />
<style scoped>
.service-mins {
  justify-content: center !important;
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-normal);
  color: var(--black-text-color);
}

.service-price- {
  justify-content: flex-end !important;
}

.service-price-arrow {
  text-align: right;
  display: grid;
  grid-template-columns: 1.8fr 0.5fr;
}

.service-price-arrow:first-child {
  flex: 1 !important;
}

.service-text- {
  text-align: center !important;
}

.drop-down-service-text {
  padding-left: 1rem;
}

.text-end-- {
  text-align: right;
  padding-right: 2.5rem;
}

.block {
  display: block;
}

.service-name__title {
  font-size: var(--font-size-large);
}

.overlay-fab-icon {
  background-color: rgba(0, 0, 0, 0.25);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
}

.search-container-mobile,
.fab-icon-none,
.show__ {
  display: none;
}

.main-head {
  margin-bottom: 0 !important;
}

.pricing_options_row {
  padding: 1rem 1.3rem;
  align-items: center;
  border-top: 0.1rem solid #e2e2ea;
  display: grid;
  grid-template-columns: 7fr 2fr;
}

.pricing_options_row div {
  flex: 1;
  font-size: var(--font-size-small);
}

.service-row_ {
  align-items: center;
  padding: 1.6rem 1rem !important;
  margin-top: 1rem;
  display: grid;
  grid-template-columns: 4.5fr 2fr;
}

.fab-icon__ {
  bottom: 4rem;
  position: sticky;
  color: #fff;
  left: calc(100%);
  transform: translate(-2rem);
  font-size: var(--font-size-small);
  min-width: 5rem;
  max-width: 5rem;
  height: 5rem;
  z-index: 101;
  border-radius: 100% !important;
}

.card_contain__ {
  position: absolute;
  bottom: -2rem;
  left: 32rem;
}

.service-row_:hover,
.pricing_options_row:hover {
  background-color: #eef3ff;
}

.service-row_ {
  display: grid;
  grid-template-columns: 1.8fr 0.5fr;
}

.jc-c {
  justify-content: center;
}

.service-pricing_ {
  align-items: center;
  display: grid;
  grid-template-columns: 1.8fr 0.5fr;
}

.duration-pricing {
  display: flex;
  align-items: center;
  column-gap: 0.5rem;
}

.service-main {
  padding: 0.5rem;
}

.service-container {
  padding: 0.5rem 1rem;
  margin-bottom: 0.5rem;
}

.service-name {
  font-size: var(--font-size-medium);
  color: var(--black-text-color);
  font-weight: var(--font-weight-bold);
}

.card-right-zindex {
  z-index: -1;
}

.px_services {
  padding: 0;
}

.drop-down-service {
  font-size: var(--font-size-small) !important;
  font-weight: var(--font-weight-normal);
}

.drop-down-price {
  font-size: var(--font-size-small) !important;
  font-weight: var(--font-weight-medium);
}

.service-container {
  background-color: #fff;
  margin: 1rem 0.5rem;
  border-radius: 0.5rem;
}

.service-box- {
  box-shadow: 0px 1px 4px 0px #00000040;
  cursor: pointer;
}

.card-container {
  position: relative !important;
}

.ssvisible-desktop {
  left: 0;
}

.card_contain {
  left: 0;
}

.service-list__ {
  justify-content: flex-end;
}

.from_pricing {
  color: var(--primary-color);
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-semibold);
}

.drop-down-price {
  font-size: var(--font-size-medium) !important;
  color: var(--primary-color) !important;
}

.client-name {
  display: flex;
  align-items: center;
  column-gap: 0.5rem;
}

:deep(.v-card-text) {
  flex: 0 !important;
}

@media (max-width: 950px) {
  .header-container {
    z-index: 0 !important;
  }

  .location-modal-mobile {
    position: absolute;
    top: 1rem;
    right: 1rem;
    z-index: 1111;
  }

  .card-title-text {
    justify-content: flex-start;
  }

  .none {
    display: none;
  }

  .dropdown .v-card {
    bottom: 5rem !important;
    right: 6rem !important;
  }

  .card-right-zindex {
    z-index: 1;
  }

  .search-container-mobile,
  .fab-icon-none,
  .show__ {
    display: block;
  }

  .fab-icon {
    right: 2rem;
    bottom: 3rem;
    height: 4rem;
    border-radius: 10rem;
  }

  .table-inner {
    height: calc(100vh - 9rem);
  }

  .service-main {
    height: 100vh;
  }

  .card-title-text {
    font-size: var(--font-size-small);
    text-align: start;
  }

  .service-pricing_ {
    flex-direction: column;
    align-items: flex-start;
  }

  .fz-sm {
    font-size: var(--font-size-x-small) !important;
    color: var(--text-color);
  }

  .pricing_options_row {
    display: flex;
    justify-content: space-between;
    padding: 0.5rem 0.8rem;
  }

  .flex-0 {
    flex: 0 !important;
  }

  .service-price-arrow {
    align-items: center;
    display: grid;
    grid-template-columns: 1fr 0.2fr;
  }

  .from_pricing {
    justify-content: flex-end;
    font-size: var(--font-size-small);
  }

  .service-row_ {
    padding: 0.5rem !important;
  }

  .drop-down-price {
    font-size: var(--font-size-small) !important;
    color: var(--primary-color) !important;
    font-weight: var(--font-weight-medium) !important;
  }

  .fab-icon__ {
    bottom: 3rem;
    left: 80%;
    min-width: 4rem !important;
    height: 4rem !important;
  }

  .card_contain__ {
    position: absolute;
    bottom: 2rem;
    left: 90%;
  }

  .card-container {
    height: 100vh !important;
    column-gap: 0 !important;
  }

  .service-name {
    font-size: var(--font-size-small);
  }

  .service-row_ div {
    justify-content: space-between;
  }

  .service-price- {
    padding-right: 0 !important;
  }

  .service-price-arrow {
    padding-left: 0 !important;
  }

  .service-pricing_ {
    flex-direction: column;
    align-items: flex-start;
    grid: none;
    display: flex;
  }

  .drop-down-service-text {
    padding-left: 0;
  }

  .service-row_ {
    grid-template-columns: 1fr 1fr;
  }

  .text-end-- {
    padding-right: 1.8rem;
  }
}
</style>
<style scoped>
.service-items-box {
  flex: 1;
  overflow: scroll;
  position: relative;
}

.service-items-box .v-search-input {
  position: sticky !important;
  top: 40px !important;
  background-color: white !important;
  z-index: 9 !important;
}

.service-items-box .items-box-title {
  position: sticky !important;
  height: 40px;
  top: 0px !important;
  background: white !important;
  z-index: 9 !important;
  width: 100%;
  padding: 0.625rem 1rem;
}

.left-card-container {
  flex: 1;
  height: auto !important;
}

.client-list-container {
  height: auto !important;
  flex: 1;
}

@media (max-width:1090px) and (min-width:950px) {
  .res-container {
    width: 98% !important;
  }

  .res-container .card-right {
    flex: 1.5;
  }

  .res-container .card-right .v-window {
    width: 98% !important;
  }
}
</style>
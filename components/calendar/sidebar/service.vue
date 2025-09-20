<template>
  <div v-if="currentView === 'services-list'" class="side-bar-container service-sidebar appointment-sidebar">
    <v-card>
      <div class="sidebar-header">
        <v-icon @click="handleSideBarBack" icon="mdi-chevron-left" size="24" color="#566A7F" />
        <p class="card-title-text">Select Services</p>
      </div>
      <div class="sidebar-card-content select-services-card-content">
        <div v-if="loading">
          <div v-for="item in 
          Array.from({ length: 15 }, (_, index) => ({ id: index }))
          " class="skeleton mh1 skeleton-text skeleton-text__body"></div>
        </div>
        <div v-else class="sidebar-card-main">
          <v-tabs v-if="context !== 'quick-sale'" v-model="tab" class="service-tab">
            <v-tab value="one">All Services</v-tab>
            <v-tab value="two" :disabled="!props.staff">{{ props.staff?.name }}</v-tab>
          </v-tabs>
          <v-window v-model="tab">
            <v-window-item value="one">
              <div class="sidebar-search-container">
                <!-- Placeholder for search functionality -->
                <input placeholder="Search services..." type="search" />
                <v-icon icon="mdi-magnify" size="22" color="#566A7F"></v-icon>
              </div>
              <div v-for="parentItem in serviceCategoryWithServices">
                <div class="service-container" v-if="parentItem?.services?.length >= 1">
                  <div class="card-title-text table-heading service-name__title">
                    {{ parentItem?.name }}
                    {{ parentItem?.services?.length }}
                  </div>
                  <div class="resource-table">
                    <div v-ripple v-for="item in parentItem?.services">
                      <div v-ripple :style="`border-left:.3rem solid ${categoryWithService?.color};padding-left:1rem`"
                        @click="handleServiceClick(item)" class="service-row_">
                        <div class="service-pricing_">
                          <div class="service-name">
                            {{ item.name }}
                          </div>
                          <div class="fz-mob fz-sm">
                            {{
                              item.price_options.length > 1
                              ? `(${item.price_options.length}) options`
                              : `${item.price_options[0]?.duration} min`
                            }}
                          </div>
                        </div>
                        <div class="service-price-arrow">
                          <div class="jc-c fz-mob from_pricing" style="color: #002478">
                            {{ item.price_options.length > 1 ? "From" : "" }}
                            ${{ sortedByPriceValue(item) }}
                          </div>
                          <div class="jc-c fz-mob">
                            <v-icon>
                              {{
                                item.price_options.length <= 1 ? "mdi-chevron-right" : serviceSelected !== item?.id
                                ? "mdi-chevron-down" : "mdi-chevron-right" }} </v-icon>
                          </div>
                        </div>
                      </div>
                      <div v-ripple @click="
                        handleCurrentViewClick(currentViewBack, pricing_item)
                        " v-if="serviceSelected === item?.id" v-for="pricing_item in item?.price_options"
                        class="pricing_options_row">
                        <div class="service-pricing_">
                          <div class="service-name">
                            {{ pricing_item?.fullName }}
                          </div>
                          <div class="fz-sm">
                            {{ pricing_item?.duration }}
                            min
                          </div>
                        </div>
                        <div class="flex-0">
                          {{ pricing_item?.price }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </v-window-item>
            <v-window-item value="two">
              <div class="sidebar-search-container">
                <!-- Placeholder for search functionality -->
                <input placeholder="Search services..." type="search" />
                <v-icon icon="mdi-magnify" size="22" color="#566A7F"></v-icon>
              </div>
              <div v-for="parentItem in staffServicesArr">
                <div class="service-container" v-if="parentItem?.services?.length >= 1">
                  <div class="card-title-text table-heading service-name__title">
                    {{ parentItem?.name }}
                    {{ parentItem?.services?.length }}
                  </div>
                  <div class="resource-table">
                    <div v-ripple v-for="item in parentItem?.services">
                      <div v-ripple :style="`border-left:.3rem solid ${categoryWithService?.color};padding-left:1rem`"
                        @click="handleServiceClick(item)" class="service-row_">
                        <div class="service-pricing_">
                          <div style="font-size: 1.2rem; color: #566a7f" class="service-name">
                            {{ item.name }}
                          </div>
                          <div class="fz-mob fz-sm">
                            {{
                              item.price_options.length > 1
                              ? `(${item.price_options.length}) options`
                              : `${item.price_options[0]?.duration} min`
                            }}
                          </div>
                        </div>
                        <div class="service-price-arrow">
                          <div class="jc-c fz-mob from_pricing" style="color: #002478">
                            {{ item.price_options.length > 1 ? "From" : "" }}
                            ${{ sortedByPriceValue(item) }}
                          </div>
                          <div class="jc-c fz-mob">
                            <v-icon>
                              {{
                                item.price_options.length <= 1 ? "mdi-chevron-right" : serviceSelected !== item?.id
                                ? "mdi-chevron-down" : "mdi-chevron-right" }} </v-icon>
                          </div>
                        </div>
                      </div>
                      <div v-ripple @click="
                        handleCurrentViewClick(currentViewBack, pricing_item)
                        " v-if="serviceSelected === item?.id" v-for="pricing_item in item?.price_options"
                        class="pricing_options_row">
                        <div class="service-pricing_">
                          <div class="service-name">
                            {{ pricing_item?.fullName }}
                          </div>
                          <div class="fz-sm">
                            {{ pricing_item?.duration }}
                            min
                          </div>
                        </div>
                        <div class="flex-0">
                          {{ pricing_item?.price }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </v-window-item>
          </v-window>
        </div>
      </div>
    </v-card>
  </div>
</template>

<script setup>
import { useServiceStore } from "@/store/service";
import { useLocationStore } from '~/store/location';
import _ from "lodash";

const { getServiceCategoryWithServicesByLocationId, getStaffServices } = useService();
const tab = ref();
const serviceCategoryWithServices = ref([]);
const staffServicesArr = ref([]);
const serviceSelected = ref(); // Currently selected service for expanding pricing options
const store = useServiceStore();
const locationStore = useLocationStore();
const loading = ref(false);

const props = defineProps({
  currentView: { type: String, required: false },
  currentViewBack: { type: String },
  context: { type: String },
  handleServiceSelect: { type: Function },
  toggleSideBarBack: { type: Function },
  currentBackState: { type: String },
  staff: { type: Object }
});

const emit = defineEmits(["current-view-update", "set-service", "set-staff-service"]);

// Function to get the lowest price from price options
const sortedByPriceValue = (item) => {
  if (!item.price_options.length) {
    return 0;
  }
  const sortedValue = item.price_options?.sort((a, b) => a.price - b.price);
  return sortedValue[0].price;
};

// Handles clicks on service items, expands pricing options if available
const handleServiceClick = (item) => {
  if (item.price_options.length <= 1) {
    handleCurrentViewClick(props.currentViewBack, item?.price_options?.[0]);
  } else if (serviceSelected.value === item?.id) {
    serviceSelected.value = -1;
  } else {
    serviceSelected.value = item?.id;
  }
};

// Handles view navigation and data updates based on context
const handleCurrentViewClick = (view, data) => {
  if (props.context === "quick-sale") {
    props.handleServiceSelect(data);
  } else if (props.context == "calendar") {
    if (data) {
      emit("set-service", data);
    }
  } else {
    if (data) {
      store.servicesData = data;
    }
  }
  emit("current-view-update", view);
};

const handleSideBarBack = () => {
  if (props?.toggleSideBarBack) {
    props?.toggleSideBarBack(props?.currentBackState)
  } else {
    handleCurrentViewClick(props?.currentViewBack)
  }
}

onBeforeMount(async () => {
  // Fetch and order services by name on component mount
  const location = locationStore.locationId || 1;
  loading.value = true;
  const { data } = await getServiceCategoryWithServicesByLocationId(location);
  serviceCategoryWithServices.value = _.orderBy(data.filter(e => e.services.length > 0), [(customer) => customer.name.toLowerCase()], ["asc"]);
  loading.value = false;

  if (props.staff?.id) {
    const { data } = await getStaffServices(props.staff?.id);
    staffServicesArr.value = _.orderBy(data.filter(e => e.services.length > 0), [(customer) => customer.name.toLowerCase()], ["asc"]);
    emit("set-staff-service", data);
  }
});

// Update services when staff or location changes
onUpdated(async () => {
  if (props.staff?.id) {
    const { data } = await getStaffServices(props.staff?.id);
    staffServicesArr.value = _.orderBy(data.filter(e => e.services.length > 0), [(customer) => customer.name.toLowerCase()], ["asc"]);
    emit("set-staff-service", data);
  }

  const location = locationStore.locationId || 1;
  const { data } = await getServiceCategoryWithServicesByLocationId(location);
  serviceCategoryWithServices.value = _.orderBy(data.filter(e => e.services.length > 0), [(customer) => customer.name.toLowerCase()], ["asc"]);
});
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.select-services-card-content {
  height: 100vh;
}
.pricing_options_row {
  padding: 1rem 1.3rem;
  display: flex;
  align-items: center;
}
.pricing_options_row div {
  flex: 1;
  font-size: 1.2rem;
}
.service-row_ {
  display: flex;
  align-items: center;
  padding: 1rem !important;
  margin-top: 0.5rem;
}
.service-row_:hover, .pricing_options_row:hover {
  background-color: #eef3ff;
}
.service-row_ div {
  flex: 1;
  display: flex;
  font-weight: 500;
}
.jc-c {
  justify-content: center;
}
.service-pricing_ {
  display: flex;
  align-items: center;
  flex: 2 !important;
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
.table-inner {
  height: 75vh;
}
.service-name {
  font-size: 1.2rem;
  color: rgb(0, 36, 120)
}
.card-right-zindex {
  z-index: -1;
}
.px_services {
  padding: 0;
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
.search-container-mobile, .fab-icon-none, .show__ {
  display: block;
}
.fab-icon {
  right: 1.5rem;
  bottom: 1.5rem;
  height: 4rem;
  border-radius: 10rem;
}
.table-inner {
  height: 80vh;
}
.service-container {
  background-color: #fff;
  margin: 1rem 0.5rem;
  border-radius: 0.5rem;
  box-shadow: 0px 1px 6px 0px #00000040;
}
.card-title-text {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--primary-color);
  text-align: start;
}
.service-pricing_ {
  flex-direction: column;
  align-items: flex-start;
}
.fz-mob {
  font-size: 1rem !important;
}
.fz-sm {
  font-size: 1rem !important;
  color: #566a7fcc;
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
  flex: 2 !important;
  flex-direction: row-reverse;
}
.from_pricing {
  justify-content: flex-end;
}
.service-row_ {
  padding: 0.5rem !important;
}
@media (max-width : 950px) {
  .service-name {
    font-size: 1.1rem !important;
  }
  .pricing_options_row div {
    font-size: 1rem !important;
  }
  .card-title-text {
    font-size: 1.2rem;
  }
}
</style>

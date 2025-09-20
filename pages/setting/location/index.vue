<template>
  <div class="main">
    <div v-if="isLoading">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <div v-else>
      <Header fromPage="Setting" title="Location" toPage="/setting" toCenterPage="/setting/location" :crossIcon="false"
        :headerBtnContain="false" :notificationUser="true" />

      <div class="card-container">
        <v-card class="card-left" v-if="isMobile ? (currentView === 'location' ? true : false) : true">
          <MobileHeader title="Location" toPage="/setting" blank_end=" " :count="`${locations?.length}`" />
          <template v-slot:title>
            <div class="card-title-text title Location_tittle">
              Locations
              <div class="-round-indicator">
                <span class="-round-indicator-text">
                  {{ locations.length }}
                </span>
              </div>
            </div>
          </template>
          <v-card-text>
            <div class="search-container">
              <input placeholder="Search..." type="search" v-model.trim="searchTerm" />
              <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
            </div>
          </v-card-text>
          <div class="left-card-container">
            <div class="client-list-container">
              <v-list-item class="client-list-item" v-ripple
                v-for="(item, index) in (filteredLocations.length ? filteredLocations : locations)" :key="item.id"
                @click=" currentViewUpdate(), SelectBg(index)"
                :class="{ 'left-list-selected': selectedIndex === index && !isMobile }">
                <div class="client-list divider" @click="getLocationByIndex(index)">
                  <div class="image">
                    <img src="../../../assets/images/setting-icons/loc.png" alt="" width="26" />
                  </div>
                  <div class="client-info">
                    <div>
                      <h3 class="client-name capitalize-first">
                        {{ item.name }}
                      </h3>
                      <p class="client-address capitalize-first">
                        {{ item?.address_line_1 }} {{ item?.city }}
                      </p>
                    </div>
                  </div>
                </div>
              </v-list-item>
            </div>
            <NuxtLink to="/setting/location/add-location" v-if="isPermissionGrantHandler('add_location')">
              <v-btn class="fab-icon visible-desktop loaction-btn" color="#002478" icon="mdi-plus" />
            </NuxtLink>
          </div>
        </v-card>
        <v-card class="card-right" :class="isMobile ? (currentView === 'location-details' ? 'active' : '') : true">
          <div style="display: flex; align-items: center;">
            <MobileHeader :stateBack="true" v-on:update-child="currentViewUpdate" :title="location?.name" />
            <v-btn class="client-edit edit-mob" v-if="isPermissionGrantHandler('edit_location') && isMobile" @click="() => navigateTo(`/setting/location/edit-location/${location?.id}`)">
              <v-icon icon="mdi-pencil" size="22" color="#002478" />
            </v-btn>
          </div>
          <div class="top d-flex justify-space-between edit-btn-location-desc">
            <div />
            <div class="card-title-text Location_tittle m-none">
              <div class="capitalize-first">{{ location?.name }}</div>
            </div>
            <div @click="() => navigateTo(`/setting/location/edit-location/${location?.id}`)" v-if="isPermissionGrantHandler('edit_location')">
              <v-btn class="client-edit" v-if="isPermissionGrantHandler('edit_location') && !isMobile">
                <v-icon icon="mdi-pencil" size="22" color="#002478" />
              </v-btn>
            </div>
          </div>
          <p v-if="!isMobile" class="client-address mt0 capitalize-first">{{ location?.address_line_1 }}, {{
            location?.city }},
            {{ location?.state }}, {{
              location?.zipcode }}</p>
          <v-tabs v-model="tab" class="border-t">
            <v-tab value="one">Details</v-tab>
            <v-tab value="two" :disabled="!isPermissionGrantHandler('edit_working_hours')">Working Hours</v-tab>
          </v-tabs>
          <v-window v-model="tab" style="flex: 1">
            <v-window-item value="one">
              <div class="location">
                <div class="location_spacing">
                  <div>
                    <p class="location-name">Location Name</p>
                    <h3 class="location-name-tittle capitalize-first">{{ location?.name }}</h3>
                  </div>
                  <div>
                    <p class="location-name">Phone Number</p>
                    <h3 class="location-name-tittle">
                      {{ location?.phone }}
                    </h3>
                  </div>
                  <div>
                    <p class="location-name">Email</p>
                    <h3 class="location-name-tittle">
                      {{ location?.email }}
                    </h3>
                  </div>
                  <div>
                    <p class="location-name">Status</p>
                    <h3 class="location-name-tittle" v-if="parseInt(location?.status) === 1">
                      Active
                    </h3>
                    <h3 class="location-name-tittle" v-else>Inactive</h3>
                  </div>
                  <div>
                    <p class="location-name">Address</p>
                    <h3 class="location-name-tittle capitalize-first">
                      {{ location?.address_line_1 + " " + location?.address_line_2 }}
                    </h3>
                  </div>
                  <div>
                    <p class="location-name">City</p>
                    <h3 class="location-name-tittle capitalize-first">
                      {{ location?.city }}
                    </h3>
                  </div>
                  <div>
                    <p class="location-name">State</p>
                    <h3 class="location-name-tittle capitalize-first">
                      {{ location?.state }}
                    </h3>
                  </div>
                  <div>
                    <p class="location-name">Zipcode</p>
                    <h3 class="location-name-tittle">
                      {{ location?.zipcode }}
                    </h3>
                  </div>
                </div>
                <div class="location_spacing">
                  <div>
                    <p class="location-name">Service tax Rate</p>
                    <h3 class="location-name-tittle">
                      {{ location?.service_tax }}%
                    </h3>
                  </div>
                  <div>
                    <p class="location-name">Product tax Rate</p>
                    <h3 class="location-name-tittle">
                      {{ location?.product_tax }}%
                    </h3>
                  </div>
                  <div>
                    <p class="location-name">Google map URL</p>
                    <h3 class="location-name-tittle">
                      {{ location?.google_map_url }}
                    </h3>
                  </div>
                </div>
                <div class="location_spacing">
                  <div>
                    <p class="location-name">Latitude</p>
                    <h3 class="location-name-tittle">{{ location?.lat }}</h3>
                  </div>
                  <div>
                    <p class="location-name">Longitude</p>
                    <h3 class="location-name-tittle">{{ location?.lng }}</h3>
                  </div>
                </div>
              </div>
            </v-window-item>
            <v-window-item value="two">
              <div class="table-container">
                <div class="border-container m_t0">
                  <div class="data-column">
                    <h5>Week Days</h5>
                  </div>
                  <div class="data-column">
                    <h5 class="working-data-tiitle">Start Time</h5>
                  </div>
                  <div class="data-column">
                    <h5>End Time</h5>
                  </div>
                </div>
                <div v-ripple v-for="item in location.working_hour" class="border-container">
                  <div class="data-column capitalize-first">
                    <p>
                      {{ item.day }}
                    </p>
                  </div>
                  <div class="data-column" v-if="item.open == 1">
                    <p>
                      {{ item.start_time }}
                    </p>
                  </div>
                  <div class="data-column" v-if="item.open == 1">
                    <p>
                      {{ item.end_time }}
                    </p>
                  </div>
                  <div class="data-column" v-if="item.open == 0">
                    <p :class="{ red: isMobile }">
                      No Shift
                    </p>
                  </div>
                  <div class="data-column" v-if="item.open == 0">
                    <p :class="{ red: isMobile }">
                      No Shift
                    </p>
                  </div>
                </div>
              </div>
              <NuxtLink to="/setting/working-hour">
                <v-btn class="edit-service">Edit Working Hours</v-btn>
              </NuxtLink>
            </v-window-item>
          </v-window>
        </v-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import Header from "@/components/reusable/header.vue";
import { isMobileFun } from "@/utils/isMobile";

useHead({ title: "Setting/Location" });

const isMobile = isMobileFun()
const { getLocations } = useLocation();

const locations = ref([]);
const filteredLocations = ref([]);
const location = ref(null);
const searchTerm = ref("");
const isLoading = ref(false);
const currentView = ref('location')
const selectedIndex = ref(0);
let tab = ref(null);

const getLocationByIndex = (index) => {
  location.value = locations.value[index];
};

const currentViewUpdate = () => {
  if (currentView.value == "location-details") {
    currentView.value = "location";
  } else {
    currentView.value = "location-details";
  }
}

watch(
  () => searchTerm.value,
  () => {
    if (searchTerm.value.length >= 0) {
      const keyword = searchTerm.value.toLowerCase();
      filteredLocations.value = locations.value.filter(
        ({ name, email, phone, city, address_line_1 }) =>
          name.toLowerCase().includes(keyword) ||
          email.toLowerCase().includes(keyword) ||
          phone.toString().includes(keyword) ||
          city.toLowerCase().includes(keyword) ||
          address_line_1.toLowerCase().includes(keyword)
      );
      if (filteredLocations.value.length) {
        location.value = filteredLocations.value[0];
      }
    } else {
      filteredLocations.value = [];
      location.value = locations.value[0];
    }
  }
);

onBeforeMount(async () => {
  isLoading.value = !isLoading.value;
  const { data } = await getLocations();
  locations.value = data;
  location.value = data[0];
  isLoading.value = !isLoading.value;
});

const SelectBg = (index) => {
  selectedIndex.value = index;
};
</script>

<style scoped>
.client-list-item {
  padding: 0 !important;
  margin-bottom: 2rem !important;
}

.table-container {
  padding: 0 5rem;
  overflow-y: scroll;
  height: calc(100vh - 23rem);
}

.border-container {
  padding: 1.4rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 0.1rem solid #d9d9d9;
  margin-top: 1rem;
}

.data-column h5 {
  font-weight: var(--font-weight-bold);
  color: var(--primary-color);
  font-size: var(--font-size-medium);
}

.data-column p {
  color: var(--black-text-color);
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-medium);
}

.capitalize-first::first-letter {
  text-transform: uppercase !important;
}

:deep(.v-tabs) {
  margin-top: 2rem;
}

.client-name {
  margin-bottom: 1rem !important;
}

.mt0 {
  margin-top: 0.5rem !important;
}

:deep(.v-tab__slider) {
  bottom: 8px;
}

.top-1 {
  top: 1rem !important;
}

.right-1 {
  right: 1.8rem !important;
}

.edit-service {
  bottom: 1rem !important;
}

.m_t0 {
  margin-top: 0 !important;
}

@media (max-width: 950px) {
  :deep(.v-tabs) {
    margin-top: 0.5rem;
  }

  .edit-service {
    bottom: 0 !important;
  }

  button.edit-mob {
    position: fixed !important;
  }

  .card-container {
    height: 100vh !important;
  }

  .header-container {
    text-transform: capitalize;
    max-width: 93vw;
  }

  .m-none {
    display: none;
  }

  .location {
    height: calc(100vh - 11rem) !important;
    overflow-y: scroll !important;
  }

  .location_spacing div {
    padding-left: 2rem;
  }

  .table-container {
    padding: 0 1rem !important;
    height: calc(100vh - 14.5rem) !important;
    padding-bottom: 3rem !important;
  }

  :deep(.edit-service .v-btn__content) {
    font-size: var(--font-size-x-small) !important;
    font-weight: var(--font-weight-normal) !important;
  }
}
</style>
<style scoped src="../../client/client.css" />
<style scoped src="../package/manage-package/manage-package.css" />
<style scoped src="./location.css" />
<style scoped src="../../staff/staff.css" />
<style scoped src="../../product/product.css" />

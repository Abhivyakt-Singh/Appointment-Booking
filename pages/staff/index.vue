<template>
  <div class="main">
    <div v-if="!staff">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <div v-else>
      <CalendarHeader v-if="!isMobile" />
      <div>
        <div class="card-container">
          <v-card class="card-left" v-if="isMobile ? (currentView === 'staff' ? true : false) : true">
            <MobileHeader v-on:update-child="currentViewUpdate" title="Staff"
              :count="Object.values(staffs).flatMap((item) => item).length" toPage="/setting"
              customStyle="margin-right:3.5rem" />
            <div v-if="isMobile && !staffLoading" class="location-modal-mobile">
              <LocationModal class="my-loc" @getSelectedLoctionEmit="getSelectedLoctionEmit" />
            </div>
            <template v-slot:title v-if="!isMobile">
              <div style="display: flex; justify-content: space-between">
                <div class="card-title-text none">
                  Staff
                  <div class="-round-indicator">
                    <span class="-round-indicator-text">
                      {{ Object.values(staffs).flatMap((item) => item).length }}
                    </span>
                  </div>
                </div>
                <span class="cal-location-container mobile-cal-location">
                  <LocationModal class="my-loc" @getSelectedLoctionEmit="getSelectedLoctionEmit" />
                </span>
              </div>
            </template>
            <v-card-text>
              <div class="search-container">
                <input placeholder="Search..." type="search" v-model="searchTerm" />
                <v-icon icon="mdi-magnify" size="22" color="#566A7F"></v-icon>
              </div>
            </v-card-text>
            <div v-if="Loading" class="ph-1 pv-1">
              <div v-for="item in Array.from({ length: 12 }, (_, index) => ({
                id: index,
              }))" class="skeleton skeleton-text skeleton-text__body"></div>
            </div>
            <div v-if="isMobile && staffLoading"
              style="position: absolute; top: 0; left: 0; width: 100vw; z-index: 999; background-color: white">
              <div class="ph-1 pv-1">
                <div class="d-flex jc-c">
                  <div class="skeleton skeleton-round"></div>
                </div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body h-4"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
              </div>
            </div>
            <div class="left-card-container">
              <div class="client-list-container">
                <div class="clinet-by-alphabet-container" v-for="(data, index) in Object.values(filterdStaffs).length
                  ? filterdStaffs
                  : staffs" :key="data.id">
                  <h4 class="client-letter">{{ index }}</h4>
                  <template v-for="item in data" :key="item.id">
                    <ListItem :item="item" @getClickID="staffDetail" :team="staff"
                      mobileClientNameText="font-size:var(--font-size-medium); font-weight:var(--font-weight-medium)"
                      mobileClientEmailText="font-size:var(--font-size-small); font-weight:var(--font-weight-normal)" />
                  </template>
                </div>
                <div style="height: 20vh; width:20px"></div>
              </div>
              <NuxtLink to="/staff/add-staff" v-if="isPermissionGrantHandler('add_staff')">
                <v-btn class="fab-icon hide-mobile fab-icon-round" color="#002478" icon="mdi-plus"></v-btn>
                <v-btn class="fab-icon hide-desktop staff-mobile-btn" color="#002478" icon="mdi-plus">
                  <v-icon icon="mdi-plus"></v-icon>
                  <!-- Add Staff -->
                </v-btn>
              </NuxtLink>
            </div>
          </v-card>
          <v-card class="card-right position-relative" :class="isMobile ? (currentView === 'view-staff' ? 'active' : '') : true
            ">
            <MobileHeader :stateBack="true" v-on:update-child="currentViewUpdate" :title="headerText"
              toPage="/setting" />
            <div v-if="Loading">
              <div class="ph-1 pv-1">
                <div class="d-flex jc-c">
                  <div class="skeleton skeleton-round"></div>
                </div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body h-4"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
              </div>
            </div>
            <div v-if="staffLoading">
              <div class="ph-1 pv-1">
                <div class="d-flex jc-c">
                  <div class="skeleton skeleton-round"></div>
                </div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body h-4"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
                <div class="skeleton skeleton-text skeleton-text__body"></div>
              </div>
            </div>
            <template v-else>
              <div class="card-main" v-if="staff">
                <div class="top-container">
                  <NuxtLink @click="navigateToFnc" v-if="isPermissionGrantHandler('edit_staff')"
                    class="edit-btn client-edit-btn">
                    <v-btn class="client-edit">
                      <v-icon icon="mdi-pencil" size="22" color="#002478"></v-icon>
                    </v-btn>
                  </NuxtLink>
                  <div v-if="!Loading" class="info-container">
                    <div class="info-centered">
                      <div class="client-info-container">
                        <div class="avatar-container">
                          <img v-if="staff?.image" class="avatar-img apply-border" :src="staff?.image" alt="Image" />
                          <h1 class="capitalize-first apply-border" v-else>
                            {{ staff?.name?.at() }}
                          </h1>
                        </div>
                        <h5 class="client-name capitalize-first">
                          {{ staff?.name }}
                        </h5>
                      </div>
                      <div class="action-btns mb-6" v-if="staff">
                        <div class="action-btn-container">
                          <nuxt-link class="action-btn-container" @click="staff.invited == 0 ? inviteNow() : ''">
                            <div v-ripple class="action-btn">
                              <v-icon icon="mdi-account-plus" size="26" color="#fff"></v-icon>
                            </div>
                            <span>
                              {{
                                staff.invited == 1 ? "Invited" : "Invite"
                              }}</span>
                          </nuxt-link>
                        </div>
                        <div class="action-btn-container">
                          <nuxt-link class="action-btn-container" :to="staff.phone != '' ? 'tel:' + staff.phone : ''">
                            <div v-ripple class="action-btn">
                              <v-icon icon="mdi-phone" size="26" color="#fff"></v-icon>
                            </div>
                            <span> Call </span>
                          </nuxt-link>
                        </div>
                        <div class="action-btn-container">
                          <nuxt-link class="action-btn-container" :to="staff.email != '' ? 'mailto:' + staff.email : ''
                            ">
                            <div v-ripple class="action-btn">
                              <v-icon icon="mdi-email" size="26" color="#fff"></v-icon>
                            </div>
                            <span> Email </span>
                          </nuxt-link>
                        </div>
                      </div>
                      <v-card style="height: 100%; box-shadow: none">
                        <v-tabs v-model="tab">
                          <v-tab value="one">Services
                            <div class="-round-indicator">
                              <span class="-round-indicator-text">
                                {{
                                  servicesWithCat.filteredServices?.flatMap(
                                    ({ services }) => services
                                  ).length
                                }}
                              </span>
                            </div>
                          </v-tab>

                          <v-tab value="two">Working Hours</v-tab>
                        </v-tabs>
                        <v-window v-model="tab" style="height: 95%">
                          <v-window-item value="one" class="position-relative fix-height--">
                            <div class="table-container">
                              <div class="table-inner serviceTable-inner service-table-inner"
                                style="overflow-x: hidden">

                                <TableService v-for="itemData in servicesWithCat.filteredServices" :key="itemData.id"
                                  :name="itemData.name" :color="itemData.color"
                                  :service-count="itemData.services?.length" :services="itemData.services" />

                                <div v-if="servicesWithCat?.filteredServices?.length <
                                  1
                                " class="input-card">
                                  <div v-if="cateLoading" class="right-content-loder">
                                    <v-progress-circular color="#002478" indeterminate />
                                  </div>
                                  <template v-else>
                                    <div class="selected-services-container title" v-if="isPermissionGrantHandler('edit_staff_service')
                                    ">
                                      <div v-ripple class="edit-btn" v-if="selectedServices?.length"
                                        @click="store.open">
                                        <v-icon icon="mdi-pencil" size="18" color="#002478"></v-icon>
                                        <span class="Edit-btn">
                                          Edit Service
                                        </span>
                                      </div>
                                    </div>
                                    <AddServices @click="store.open" />
                                  </template>
                                </div>
                              </div>
                            </div>
                            <v-btn v-if="isPermissionGrantHandler('edit_staff_service')" class="edit-service"
                              @click="store.open()">Edit
                              Services</v-btn>
                          </v-window-item>
                          <v-window-item value="two" class="position-relative fix-height--">
                            <div class="table-container text-center working-table">
                              <div class="table-inner working-hour-table-inner">
                                <v-table>
                                  <thead fixed-header>
                                    <tr>
                                      <th class="text-center">Week Days</th>
                                      <th class="text-center">Start Time</th>
                                      <th class="text-center">End Time</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    <tr v-for="item in staff?.working_hours" :key="item.id">
                                      <td class="capitalize-first">{{ item.day }}</td>
                                      <td v-if="item.open == 1">
                                        {{
                                          moment(
                                            item.start_time,
                                            "HH:mm A"
                                          ).format("HH:mm A")
                                        }}
                                      </td>
                                      <td v-if="item.open == 1">
                                        {{
                                          moment(
                                            item.end_time,
                                            "HH:mm A"
                                          ).format("HH:mm A")
                                        }}
                                      </td>
                                      <td v-if="item.open == 0" class="no-shift">No Shift</td>
                                      <td v-if="item.open == 0" class="no-shift">No Shift</td>
                                    </tr>
                                  </tbody>
                                </v-table>
                              </div>
                            </div>
                            <NuxtLink to="/setting/working-hour" v-if="isPermissionGrantHandler('edit_working_hours')
                            ">
                              <v-btn class="edit-service edit-working">Edit Working Hours</v-btn>
                            </NuxtLink>
                          </v-window-item>
                        </v-window>
                      </v-card>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </v-card>
        </div>
      </div>
    </div>
    <template v-if="store.isOpen">
      <ServiceModal @getSelectedServicesEmit="getSelectedServicesEmit"
        :existedServices="servicesWithCat.filteredServices" :selectedLocationId=locationStore?.locationId
        v-if="servicesWithCat.services.length > 0" />
    </template>
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import LocationModal from "@/components/reusable/location-modal.vue";
import ListItem from "@/components/reusable/list-item";
import TableService from "~/components/reusable/tableService.vue";
import CalendarHeader from "@/components/calendar-header";
import ServiceModal from "@/modals/serviceModal";
import AddServices from "@/components/service/add-services.vue";
import _ from "lodash";
import moment from "moment";
import { useServiceStore } from "@/store/service";
import { useStaffStore } from "@/store/staff";
import { useAuthStore } from "@/store/auth";
import { isMobileFun } from "@/utils/isMobile";
import { useToasterStore } from "~/store/toaster";
import { useLocationStore } from "@/store/location";

useHead({ title: "Staff" });

const toasterStore = useToasterStore();
const { getStaffById, updatedAssignedService, getStaffListByLocation, inviteStaff } = useStaff();
const { getServiceCategoryWithServices } = useService();
const locationStore = useLocationStore();
const { previousStaff } = useStaffStore();
const isMobile = isMobileFun();
const store = useServiceStore();
const userStore = useAuthStore();

const businessState = ref('');
const staffs = ref([]);
const staff = ref({});
const staffLoading = ref(false);
const cateLoading = ref(false);
const Loading = ref(false);
const servicesWithCatDataState = ref();
const tab = ref(null);
const headerText = ref("Staff");
const currentView = ref("staff");
const servicesWithCat = ref({
  services: [],
  filteredServices: [],
});
const { query } = useRoute();
const searchTerm = ref("");
const staffsData = ref([]);
const filterdStaffs = ref([]);

userStore.getUser();

const getSelectedLoctionEmit = async (id) => {
  searchTerm.value = "";
  const { data } = await getStaffListByLocation({
    location_id: id,
  });
  locationStore.locationId = id;
  staffsData.value = data;
  staffs.value = _.groupBy(
    _.orderBy(data, [(customer) => customer.name.toLowerCase()], ["asc"]),
    (item) => item.name.charAt(0).toUpperCase()
  );
  if (data.length === 0) {
    toasterStore.error({ text: "No staff found in selected location." });
  } else {
    staff.value = Object.values(staffsData.value)?.[0];
    servicesWithCat.value.filteredServices =
      servicesWithCat.value.services.reduce((result, item) => {
        const filteredServices = item.services.filter(({ staffs }) =>
          staffs.some(({ id }) => id === staff.value.id)
        );

        if (filteredServices.length > 0) {
          result.push({
            ...item,
            services: filteredServices,
          });
        }

        return result;
      }, []);
  }
};

watch(
  () => searchTerm.value,
  () => {
    if (searchTerm.value.length > 0) {
      let keyword = searchTerm.value.toLowerCase();
      filterdStaffs.value = staffsData.value.filter(
        ({ name, email }) =>
          name.toLowerCase().includes(keyword) ||
          email.toLowerCase().includes(keyword)
      );
      if (filterdStaffs.value.length) {
        filterdStaffs.value = _.groupBy(
          _.orderBy(
            filterdStaffs.value,
            [({ name }) => name.toLowerCase()],
            ["asc"]
          ),
          ({ name }) => name.charAt(0).toUpperCase()
        );
        staff.value = Object.values(filterdStaffs.value)?.[0]?.[0];

        if (Object.values(filterdStaffs.value)?.[0].length > 0) {
          staffDetail(Object.values(filterdStaffs.value)?.[0]?.[0].id);
        }
        servicesWithCat.value.filteredServices =
          servicesWithCat.value.services.filter((item) => {
            const filteredServices = item.services.filter(({ staffs }) =>
              staffs.some(({ id }) => id === staff.value.id)
            );
            return filteredServices.length > 0;
          });
      }
    } else {
      filterdStaffs.value = [];
      staff.value = Object.values(staffs.value)?.[0]?.[0];
      if (staffs.value.length > 0) {
        staffDetail(staffs.value[0].id);
      }
      servicesWithCat.value.filteredServices =
        servicesWithCat.value.services.filter((item) => {
          const filteredServices = item.services.filter(({ staffs }) =>
            staffs.some(({ id }) => id === staff.value.id)
          );
          return filteredServices.length > 0;
        });
    }
  }
);

const currentViewUpdate = (params) => {
  if (currentView.value == "view-staff") {
    currentView.value = "staff";
  } else {
    currentView.value = "view-staff";
    headerText.value = "";
  }
};

const inviteNow = async () => {
  const { status } = await inviteStaff(staff.value.id);
  if (status) {
    toasterStore.success({ text: "Services Updated Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
};

const staffDetail = async (id) => {
  if (id === staff?.value?.id) {
    currentViewUpdate();
    return;
  };
  if (userStore.user.id !== id) {
    staffLoading.value = true;
    const { data } = await getStaffById(id);
    staff.value = data;
    previousStaff.value = id;
    staffLoading.value = false;
    const categoryWithServices = [];

    const servicesById = {};

    data?.services?.forEach(({ category, ...item }) => {
      const itemId = category?.id;

      servicesById[itemId] = {
        ...category,
        services: (servicesById[itemId]?.services || []).concat(item),
      };
    });

    categoryWithServices.push(...Object.values(servicesById));
    servicesWithCat.value.filteredServices = categoryWithServices;
    currentViewUpdate();
  } else if (userStore.user.id === id) {
    staffLoading.value = true;
    const { data } = await getStaffById(id);
    staff.value = data;
    staffLoading.value = false;
    servicesWithCat.value.filteredServices =
      servicesWithCat.value.services.filter((item) => {
        const filteredServices = item.services.filter(({ staffs }) =>
          staffs.some(({ id }) => id === data.id)
        );
        return filteredServices.length > 0;
      });
    currentViewUpdate();
  }
};

const navigateToFnc = async () => {
  navigateTo({ path: `/staff/edit-staff/${staff.value.id}` }).then(() => {
    staffDetail(staff.value.id);
  });
};

const getSelectedServicesEmit = async (services, servicesIds) => {
  servicesWithCat.value.filteredServices = services;
  const { status } = await updatedAssignedService({
    services: servicesIds,
    staff_id: staff.value.id,
  });
  if (status) {
    toasterStore.success({ text: "Services Updated Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
};

const priceOptionsValue = (priceOptions) =>
  priceOptions?.sort((a, b) => a.price - b.price)[0];

onMounted(async () => {
  Loading.value = true
  const { data } = await getStaffListByLocation({
    location_id: locationStore?.locationId,
  });
  Loading.value = false
  staffsData.value = data;
  staffs.value = _.groupBy(
    _.orderBy(data, [(customer) => customer.name.toLowerCase()], ["asc"]),
    (item) => item.name.charAt(0).toUpperCase()
  );
  if (!isMobile) {
    staffLoading.value = true;
  }
  if (previousStaff.value) {
    staffLoading.value = true;
    staffDetail(previousStaff.value);
  }
  const { selected_id } = query;
  const { data: staffData } = await getStaffById(
    previousStaff.value || selected_id || Object.values(staffs.value)?.[0]?.[0]?.id
  );

  staff.value = staffData;
  staffLoading.value = false;
  cateLoading.value = true;
  const { data: servicesWithCatData } = await getServiceCategoryWithServices();
  cateLoading.value = false;
  servicesWithCatDataState.value = servicesWithCatData;
  servicesWithCat.value.services = servicesWithCatData;
  servicesWithCat.value.filteredServices =
    servicesWithCat.value.services.reduce((result, item) => {
      const filteredServices = item.services.filter(({ staffs }) =>
        staffs.some(({ id }) => id === staff.value.id)
      );
      if (filteredServices.length > 0) {
        result.push({
          ...item,
          services: filteredServices,
        });
      }

      return result;
    }, []);
});

onBeforeMount(() => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
})

onBeforeRouteLeave((to, from, next) => {
  if (to.name === "staff-edit-staff-id") {
    previousStaff.value = staff.value.id;
    return next();
  } else if (to.name === "setting-working-hour") {
    previousStaff.value = staff.value.id;
    return next();
  } else {
    previousStaff.value = null;
  }
  if (currentView.value === "view-staff") {
    currentView.value = "staff";
    // preventing the current route
    return false;
  }
  // not preventing the route
  return next();
});
</script>

<style scoped src="./staff.css" />
<style scoped src="../client/client.css" />
<style scoped>
.fab-icon-round {
  border-radius: 50% !important;
}

.right-content-loder {
  height: 30vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fix-height-- {
  height: 90%;
}

.from__pricing {
  font-size: 1.2rem;
  font-weight: 400;
  color: #444053;
}

.staff-table {
  display: flex;
  flex-direction: column;
  padding: 0 0.5rem;
  width: 100%;
  margin-left: 1rem;
}

.staff-tbody {
  display: flex;
  flex-direction: column;
}

.table-row-mobile {
  display: grid;
  grid-template-columns: 3fr 1.5fr 1.5fr;
  align-items: center;
}

.table-row-mobile td {
  display: flex;
  justify-self: center;
}

.desktopHide {
  display: none;
}

.table-row-mobile td:first-child {
  display: flex;
  justify-self: flex-start;
}

.info-centered h5 {
  font-weight: var(--font-weight-semibold);
}

.working-hour-table-inner {
  height: calc(100vh - 37rem) !important;
}

.apply-border {
  border: 0.1rem solid #002478;
  height: 4rem;
  width: 4rem;
  display: grid;
  place-items: center;
  border-radius: 50%
}

.avatar-img.apply-border {
  height: 4.2rem;
  width: 4.2rem;
  padding: .2rem;
}

@media (max-width: 950px) {
  .td-three {
    color: var(--blue-font);
    font-size: var(--font-size-small);
    font-weight: var(--font-weight-semibold);
  }

  .table-row-mobile td {
    display: flex;
    justify-self: start;
  }

  .staff-mobile-btn {
    position: fixed;
    bottom: 3rem !important;
    font-size: 0.75rem;
  }

  .card-title-text {
    justify-content: start !important;
  }

  .table-card-title-text {
    font-size: var(--font-size-medium) !important;
  }

  .client-edit {
    height: 2.5rem;
    font-size: 2rem;
  }

  .mdi-chevron-right {
    display: none;
  }

  .table-row-mobile {
    display: flex;
    flex-direction: column;
  }

  .table-row-mobile {
    display: grid;
    grid-template-rows: repeat(2, 1fr);
    grid-template-columns: 2fr 1fr;
    margin-bottom: 1rem;
    padding: 0 0.5rem;
  }

  .table-row-mobile td {
    height: 1.5rem !important;
  }

  .end__ {
    display: flex;
    justify-content: flex-end;
    width: 100% !important;
    padding-right: 0 !important;
  }

  .from__pricing {
    font-size: 1.2rem;
    font-weight: 600 !important;
  }

  .location-modal-mobile {
    position: absolute;
    top: 1rem;
    right: 1rem;
    z-index: 1111;
  }

  .staff-table {
    margin-left: 0 !important;
  }

  .mobileHide {
    display: none;
  }

  .table-inner {
    height: calc(100vh - 26rem);
  }

  .working-hour-table-inner {
    height: calc(100vh - 22rem) !important;
  }

  .mt-5 {
    margin-top: 0 !important;
  }

  .edit-service {
    bottom: 1rem !important;
    position: fixed !important;
  }

  :deep(.v-table__wrapper) {
    height: calc(100vh - 25rem) !important;
    padding-bottom: 2rem;
  }
}
</style>
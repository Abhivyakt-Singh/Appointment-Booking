<template>
  <div class="main">
    <Header fromPage="Setting" title="Add-ons" toPage="/setting" toCenterPage="/settings" :crossIcon="false"
      :headerBtnContain="false" :notificationUser="true" />
    <div v-if="Loading && isMobile && previousAddOnId.value !== null" class="loader-container">
      <v-progress-circular color="#002478" indeterminate />
    </div>
    <div v-if="!show" />
    <div>
      <div class="card-container">
        <v-card v-if="isMobile ? (currentView === 'add-ons' ? true : false) : true" class="card-left rounded">
          <MobileHeader toPage="/setting" blank_end=" " title="Add-ons" :count="addonsList.length" />
          <template v-slot:title v-if="!isMobile">
            <div class="card-title-text">
              Add-ons
              <div class="-round-indicator">
                <span class="-round-indicator-text">{{ addonsList.length }}</span>
              </div>
            </div>
          </template>
          <v-card-text>
            <div class="search-container">
              <input placeholder="Search..." type="search" v-model.trim="searchAddons" />
              <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
            </div>
          </v-card-text>
          <div v-if="serviceLoading" class="ph-1 pv-1">
            <div v-for="item in Array.from({ length: 12 }, (_, index) => ({ id: index }))"
              class="skeleton skeleton-text skeleton-text__body" />
          </div>
          <div class="left-card-container">
            <div class="client-list-container">
              <v-list-item v-if="filteredAddonsList.length || addonsList.length" class="client-list-item"
                :class="item?.id === activeValue && !isMobile && 'left-list-selected'" v-ripple
                v-for="item in filteredAddonsList.length ? filteredAddonsList : addonsList" :key="item.id">
                <div class="client-list divider" @click="addonsDetailHandler(item.id)">
                  <div class="d-flex align-center">
                    <div class="image">
                      <img src="../../../assets/images/bar-img.png" class="bar-img" />
                    </div>
                    <div class="client-info">
                      <h3 class="client-name capitalize-first">{{ item.addon_name }}</h3>
                    </div>
                  </div>
                  <div class="price">{{ businessState?.currency }}{{ item.price }}</div>
                </div>
              </v-list-item>
              <v-list-item v-else>
                <div :class="serviceLoading && 'loading-none'">
                  <h3 class="text-center">No Data Found</h3>
                </div>
              </v-list-item>
              <div style="height: 20vh; min-width: 5vw;" />
            </div>
            <NuxtLink to="/setting/add-ons/add-addons" v-if="isPermissionGrantHandler('add_add_ons')">
              <v-btn class="fab-icon" color="#002478" icon="mdi-plus" />
            </NuxtLink>
          </div>
        </v-card>
        <v-card :class="isMobile ? currentView === 'add-ons-details' ? 'active' : '' : true"
          class="card-right position-relative">
          <MobileHeader :stateBack="true" v-on:update-child="currentViewUpdate" toPage="/setting" blank_end=" "
            :title="addonsDetail?.addon_name" />
          <div v-if="serviceLoading" class="ph-1 pv-1">
            <div v-for="item in Array.from({ length: 12 }, (_, index) => ({ id: index }))" class="skeleton skeleton-text skeleton-text__body" />
          </div>
          <div v-if="Loading" class="loader-container">
            <v-progress-circular color="#002478" indeterminate />
          </div>
          <div v-if="!Loading">
            <div :class="serviceLoading && 'loading-none'" class="No-Discount" v-if="addonsServices?.length === 0">
              <EmptyPage image="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/bag-cross.png"
                text="No Add-ons Added Yet!" subText="Create add-ons and offer them together with your services." />
            </div>
          </div>

          <div v-if="addonsServices?.length !== 0 && !Loading">
            <div class="top d-flex justify-center">
              <div />
              <div class="text-center">
                <div class="card-title-text">
                  <div class="capitalize-first"> {{ addonsDetail?.addon_name }}</div>
                </div>
                <div class="add-on-time">{{ addonsDetail?.duration }} Min</div>
                <div class="add-on-price">{{ businessState?.currency }}{{ addonsDetail?.price }}</div>
              </div>

              <v-btn v-if="isPermissionGrantHandler('edit_add_ons')" class="client-edit" @click="() => navigateTo(`/setting/add-ons/edit-addons/${addonsDetail.id}`)">
                <v-icon icon="mdi-pencil" size="22" color="#002478" />
              </v-btn>
            </div>
            <div class="text-center sub__text border-t pt">
              <div class="title__text sub-heading">Services</div>
            </div>

            <div class="table-container">
              <div class="table-inner">
                <TableService
                  v-for="itemData in filteredAddonsServices.length ? filteredAddonsServices : addonsServices"
                  :key="itemData.id" :name="itemData.name" :service-count="itemData.services?.length"
                  :services="itemData.services" :color="itemData.color" />
              </div>
            </div>
          </div>
        </v-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import Header from "@/components/reusable/header.vue";
import TableService from "~/components/reusable/tableService.vue";
import EmptyPage from "~/components/reusable/emptyPage.vue";
import { useServiceStore } from "@/store/service";
import { isMobileFun } from "@/utils/isMobile";

useHead({ title: "Settings/Add-ons" });

const { getServiceCategoryWithServices } = useService();
const { getAddonsList, showAddonsById } = useAddons();
const isMobile = isMobileFun();
const { previousAddOnId } = useServiceStore();

const businessState = ref('')
const addonsList = ref([]);
const allAddonsList = ref([]);
const addonsDetail = ref(null);
const addonsServices = ref([]);
const categoryWithServices = ref([]);
const searchAddons = ref("");
const filteredAddonsList = ref([]);
const filteredAddonsServices = ref("");
const searchService = ref("");
const serviceLoading = ref(false);
const Loading = ref(false);
const currentView = ref("add-ons");
const activeValue = ref(1);

const getFilterData = (data) =>
  categoryWithServices.value
    .map((brand) => ({
      ...brand,
      services: brand.services.filter((service) =>
        data.some(
          (item) =>
            parseInt(item.category_id) === parseInt(service.category_id) &&
            parseInt(item.id) === parseInt(service.id)
        )
      ),
    }))
    .filter((brand) => brand.services.length > 0);

const addonsDetailHandler = async (id) => {
  activeValue.value = id;
  if (id === addonsDetail?.value?.id) {
    currentView.value = "add-ons-details";
    return;
  }
  previousAddOnId.value = id;
  Loading.value = true;
  currentView.value = "add-ons-details";
  const { data } = await showAddonsById(id);
  addonsDetail.value = data;
  addonsServices.value = getFilterData(addonsDetail.value.services);
  Loading.value = false;
};

watch(
  () => searchAddons.value,
  async () => {
    const keyword = searchAddons.value?.trim().toLowerCase();
    if (keyword) {
      // Filter addons based on the search term
      filteredAddonsList.value = allAddonsList.value.filter(({ addon_name }) =>
        addon_name.toLowerCase().includes(keyword)
      );

      if (filteredAddonsList.value.length) {
        addonsDetail.value = filteredAddonsList.value[0]; // Set first result as default detail
      } else {
        addonsDetail.value = {}; // Reset detail when no match
        addonsList.value = [];
      }
    } else {
      // Reset to original list if no search term
      filteredAddonsList.value = allAddonsList.value;
      addonsList.value = allAddonsList.value;
      addonsDetail.value = addonsList.value?.[0] || {}; // Handle empty list gracefully
    }
  }
);

watch(
  () => searchService.value,
  () => {
    let keyword = searchService.value.toLowerCase();
    filteredAddonsServices.value =
      searchService.value.length >= 3
        ? addonsServices.value
          .map((cat) => ({
            ...cat,
            services: cat.services.filter(({ name }) =>
              name.toLowerCase().includes(keyword)
            ),
          }))
          .filter(({ services }) => services.length > 0)
        : [];
  }
);

const currentViewUpdate = () => {
  if (currentView.value == "add-ons") {
    currentView.value = "add-ons";
  } else if (currentView.value == "add-ons-details") {
    currentView.value = "add-ons";
  }
};

onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  serviceLoading.value = true;
  const { data: listData } = await getAddonsList();
  serviceLoading.value = false;
  Loading.value = true
  addonsList.value = listData;
  allAddonsList.value = listData;
  const { data: resServices } = await getServiceCategoryWithServices();
  categoryWithServices.value = resServices;

  if (addonsList.value.length > 0) {
    const { data: showData } = await showAddonsById(previousAddOnId.value || addonsList.value[0].id);
    addonsDetail.value = showData;
    addonsServices.value = getFilterData(addonsDetail.value.services);
    Loading.value = false
  }

  if (previousAddOnId.value) {
    addonsDetailHandler(previousAddOnId.value);
  }

  Loading.value = false
});

onBeforeRouteLeave((to, from, next) => {
  if (to.name !== "setting-add-ons-edit-addons-id") {
    previousAddOnId.value = null;
  }
  return next();
});
</script>

<style scoped src="../../client/client.css" />
<style scoped src="../resource/resource.css" />
<style scoped src="./add-ons.css" />
<style scoped src="../../setting/location/location.css" />
<style scoped>
.staff-table {
  display: flex;
  flex-direction: column;
  padding: 0 0.5rem;
  width: 100%;
}

.staff-tbody {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
  row-gap: 1rem;
}

.table-row-mobile {
  display: grid;
  grid-template-columns: 4.5fr 2.5fr 1.5fr;
  align-items: center;
  margin-bottom: 0.5rem;
}

.from__pricing {
  font-size: var(--font-size-small);
  color: var(--black-text-color);
  font-weight: var(--font-weight-normal);
}

.table-row-mobile td {
  display: flex;
  align-items: center;
}

.loading-none {
  display: none;
}

.No-Discount {
  margin-left: 0%;
  margin-top: 20%;
  padding: 0 12rem;
}

.bar-img {
  width: 2.6rem;
  height: 2.6rem;
}

.client-list-item {
  padding: 0.3rem 0.6rem 0.3rem 0 !important;
}

.divider {
  border-bottom: none !important;
  padding: 0;
}

.desktopHide {
  display: none;
}

.card_title_ {
  display: flex;
  align-items: center;
  -moz-column-gap: 0.5rem;
  column-gap: 0.5rem;
}

.top {
  border-bottom: none !important;
  padding: 2rem 1rem 1rem 1rem;
}

.pt {
  padding-top: 0.5rem;
}

@media (max-width: 950px) {
  .staff-mobile-btn {
    position: fixed;
    bottom: 6rem;
    font-size: 0.75rem;
  }

  .card-title-text {
    display: none;
  }

  .mdi-chevron-right {
    display: none;
  }

  .table-row-mobile {
    display: grid;
    grid-template-rows: repeat(2, 1fr);
    grid-template-columns: 1fr 1fr;
    margin-bottom: 1rem;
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
    font-size: 1rem;
  }

  .table-container {
    height: 100vh;
  }

  .table-inner {
    height: calc(100vh - 16rem);
  }

  .sub__text {
    padding-right: 1rem;
  }

  .mobileHide {
    display: none;
  }

  .td-three {
    justify-self: flex-end;
  }

  .resource-table tbody tr td:first-child {
    font-size: var(--font-size-small) !important;
    font-weight: var(--font-weight-bold);
  }

  .resource-table tbody tr td:nth-child(3) {
    font-size: var(--font-size-x-small) !important;
    color: var(--black-text-color);
    font-weight: var(--font-weight-normal);
  }

  .td-three {
    color: var(--blue-font);
    font-size: var(--font-size-small);
    font-weight: var(--font-weight-semibold);
  }

  .card-title-subText {
    font-size: var(--font-size-medium);
  }

  .top {
    display: block !important;
    padding: 0 1rem 1rem 1rem !important;
  }

  .m-pr-1 {
    padding-right: 1rem;
  }
}
</style>
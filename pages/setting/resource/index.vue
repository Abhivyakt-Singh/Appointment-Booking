<template>
  <div class="loader-container" v-if="!resourceList && !resourceList.length">
    <v-progress-circular color="#002478" indeterminate />
  </div>

  <div class="main" v-else>
    <Header fromPage="Setting" title="Resource" toPage="/setting" toCenterPage="/settings" :crossIcon="false"
      :headerBtnContain="false" :notificationUser="true" />
    <div>
      <div class="card-container">
        <v-card class="card-left" v-if="isMobile ? (currentView === 'resource' ? true : false) : true">
          <MobileHeader toPage="/setting" blank_end=" " title="Resource" :count="`${resourceList?.length}`" />
          <template v-slot:title v-if="!isMobile">
            <div class="card-title-text m-none">
              Resource
              <div class="-round-indicator">
                <span class="-round-indicator-text">
                  {{ resourceList?.length }}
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
          <div v-if="serviceLoading" class="ph-1 pv-1">
            <div v-for="item in Array.from({ length: 12 }, (_, index) => ({ id: index }))"
              class="skeleton skeleton-text skeleton-text__body" />
          </div>
          <div class="left-card-container">
            <div class="client-list-container">
              <v-list-item v-if="filteredResourceList.length || resourceList.length" class="client-list-item" v-ripple
                v-for="(item, index) in filteredResourceList.length ? filteredResourceList : resourceList"
                :key="item.id" :class="item?.id === activeValue && !isMobile && 'left-list-selected'"
                @click=" getActiveVale(item)">
                <div class="client-list divider" @click="resourceDetailHandler(index)">
                  <div class="image">
                    <img src="../../../assets/images/bar-img.png" class="bar-img" />
                  </div>
                  <div class="client-info">
                    <h3 class="client-name capitalize-first">
                      {{ item.name }}
                    </h3>
                  </div>
                </div>
              </v-list-item>
              <div v-if="resourceList.length === 0 && !filteredResourceList.length">
                <div :class="serviceLoading && 'loading-none'">
                  <h3 class="client-name text-center">No Resource Found</h3>
                </div>
              </div>
            </div>
            <NuxtLink to="/setting/resource/add-resource" v-if="isPermissionGrantHandler('add_resource')">
              <v-btn class="fab-icon visible-desktop" color="#002478" icon="mdi-plus" />
              <v-btn class="fab-icon desktop-hide" color="#002478" icon="mdi-plus">
                <v-icon icon="mdi-plus" />
              </v-btn>
            </NuxtLink>
          </div>
        </v-card>
        <v-card :class="isMobile ? (currentView === 'purchase-giftcard-details' ? 'active' : '') : true"
          class="card-right">
          <MobileHeader :stateBack="true" v-on:update-child="currentViewUpdate" title="Details" blank_end=" " />
          <div v-if="serviceLoading" class="ph-1 pv-1">
            <div v-for="item in Array.from({ length: 12 }, (_, index) => ({
              id: index,
            }))" class="skeleton skeleton-text skeleton-text__body"></div>
          </div>
          <div :class="serviceLoading && 'loading-none'" class="No-Discount" v-if="resourceList?.length === 0">
            <EmptyPage image="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/scissor.png"
              text="Setup Bookable Resources"
              subText="Rooms, booths, equipment - you name it! Here youcan setup resources used for booking availability.You’ll be able to see your resources in the calendarand track usage in reports" />
          </div>
          <div v-if="resourceList?.length !== 0">
            <div class="top_ d-flex justify-center">
              <div />
              <div class="card-title-text card-tittle-text mT">
                <div class="capitalize-first"> {{ resourceDetail?.name }}</div>
              </div>
              <div v-if="isPermissionGrantHandler('edit_resource')">
                <NuxtLink :to="editEesourceUrl">
                  <v-btn class=" client-edit  resource-edit">
                    <v-icon icon="mdi-pencil" size="22" color="#002478" />
                  </v-btn>
                </NuxtLink>
              </div>
            </div>
            <div class="text-center sub__text border-t">
              <div class="card-title-text sub-heading">Services</div>
            </div>

            <div class="table-container">
              <div class="table-inner">
                <TableService
                  v-for="itemData in filteredResourceServices.length ? filteredResourceServices : selectedResourceServices"
                  :key="itemData.id" :name="itemData.name" :service-count="itemData.services.length"
                  :color="itemData.color" :services="itemData.services" />

                <div v-if="selectedResourceServices.length === 0">
                  <div :class="serviceLoading && 'loading-none'">
                    <div class="card-title-text table-heading">
                      No Service Found
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </v-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import EmptyPage from "~/components/reusable/emptyPage.vue";
import TableService from "~/components/reusable/tableService.vue";
import { useServiceStore } from "~/store/service";

useHead({ title: "Settings/Resource" });


const { getServiceCategoryWithServices } = useService();
const { getResourceList } = useResource();
const { previousResource } = useServiceStore();

const businessState = ref('');
const activeValue = ref(1);
const resourceList = ref([]);
const allResourceList = ref([]);
const resourceDetail = ref(null);
const categoryWithServices = ref([]);
const filteredResourceList = ref([]);
const searchTerm = ref("");
const serviceLoading = ref(false);
const selectedResourceServices = ref([]);
const filteredResourceServices = ref([]);
const searchService = ref("");
const currentView = ref("resource");


const editEesourceUrl = computed(() => `/setting/resource/edit-resource/${resourceDetail.value?.id}`);

const isMobile = computed(() => typeof window !== "undefined" ? window.innerWidth <= 950 : false);

const currentViewUpdate = () => {
  if (currentView.value == "resource-details") {
    currentView.value = "resource";
  } else {
    currentView.value = "resource-details";
  }
}

const getFilterData = (data) =>
  categoryWithServices.value &&
  categoryWithServices.value
    .map((item) => ({
      ...item,
      services: data?.filter(
        (cat) => Number(cat.category_id) === Number(item.id)
      ),
    }))
    .filter((item) => item.services.length > 0);

const resourceDetailHandler = async (index) => {
  resourceDetail.value = resourceList.value[index];
  previousResource.value = resourceList.value[index];
  selectedResourceServices.value = getFilterData(resourceDetail.value.services);
  currentView.value = "resource-details";
};

watch(
  () => searchTerm.value,
  async () => {
    if (searchTerm.value.length > 0) {
      const keyword = searchTerm.value.toLowerCase();
      filteredResourceList.value = allResourceList.value.filter(({ name }) =>
        name.toLowerCase().includes(keyword)
      );
      if (filteredResourceList.value.length) {
        resourceList.value = filteredResourceList.value;
        resourceDetail.value = filteredResourceList.value[0];
        selectedResourceServices.value = getFilterData(
          resourceDetail.value.services
        );
      } else {
        filteredResourceList.value = [];
        resourceList.value = []
      }
    } else {
      filteredResourceList.value = allResourceList.value;
      resourceList.value = allResourceList.value;
      resourceDetail.value = resourceList.value[0];
      selectedResourceServices.value = getFilterData(
        resourceDetail.value.services
      );
    }
  }
);

watch(
  () => searchService.value,
  () => {
    if (searchService.value.length >= 3) {
      const keyword = searchService.value.toLowerCase();
      filteredResourceServices.value = selectedResourceServices.value.filter(
        ({ services }) =>
          services.some((service) =>
            service.name.toLowerCase().includes(keyword)
          )
      );
    } else {
      filteredResourceServices.value = [];
    }
  }
);

function getActiveVale(item) {
  activeValue.value = item.id;
}

// list Resource API
onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  serviceLoading.value = true;
  const { data: resourceListData } = await getResourceList();
  const { data: catWithServices } = await getServiceCategoryWithServices();
  serviceLoading.value = false;
  resourceList.value = resourceListData;
  allResourceList.value = resourceListData;
  categoryWithServices.value = catWithServices;
  resourceDetail.value = previousResource.value || resourceList.value[0];
  activeValue.value = resourceDetail.value.id;
  if (previousResource.value) {
    currentView.value = "resource-details";
  }

  selectedResourceServices.value = getFilterData(resourceDetail.value.services);
});

onBeforeRouteLeave((to, from, next) => {
  if (to.name !== "setting-resource-edit-resource-id") {
    previousResource.value = null;
  }
  return next();
});
</script>

<style scoped src="../../client/client.css" />
<style scoped src="./resource.css" />
<style scoped>
.client-list:hover {
  background-color: #eef3ff;
}

.resource-table {
  width: 100%;
}

.resource-table-row {
  display: block;
}

.td-start-- {
  padding-left: 1rem;
  font-size: 1.4rem !important;
}

.td-end-- {
  display: flex;
  align-items: center;
  justify-content: flex-end;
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

.client-list {
  padding-top: 0;
  padding-bottom: 0;
}

.client-list-container {
  padding: 1rem;
}

.client-list-item {
  padding: 0 !important;
  margin-bottom: 2rem !important;
  border-radius: 1rem;
}

.card-text-counter {
  display: flex;
  align-items: center;
  column-gap: 0.5rem;
}

.desktopHide {
  display: none;
}

.staff-table {
  display: flex;
  flex-direction: column;
  padding: 0 0.5rem;
  width: 100%;
  padding-left: 1rem;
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
}

.desktopHide {
  display: none;
}

.table-row-mobile td:first-child {
  display: flex;
  justify-self: flex-start;
}

.from__pricing {
  font-size: var(--font-size-small);
  color: var(--text-color);
  font-weight: var(--font-weight-normal);
}

.card-title-subText {
  padding-left: 0.5rem;
}

@media (max-width: 950px) {
  .card-right {
    display: block !important;
  }

  .m-none {
    display: none !important;
  }

  .table-container {
    height: 100vh;
  }

  .table-inner {
    height: calc(100vh - 14rem);
    padding: 1rem 0
  }

  .mobileHide {
    display: none !important;
  }

  .table-row-mobile {
    display: grid;
    grid-template-rows: repeat(2, 1fr);
    grid-template-columns: 2fr 1fr;
    margin-bottom: 1rem;
    padding: 0 0.5rem;
  }

  .card-title-subText {
    font-size: var(--font-size-medium);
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
    justify-self: flex-end;
  }

  .card-title-subText {
    padding-left: 0.8rem;
  }

  .top_ {
    padding: 2rem 1rem;
  }

  .pL {
    padding-left: 1.6rem;
  }
}
</style>
<style scoped src="../location/location.css" />
<template>
  <div class="main">
    <div v-if="!giftCards">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <div v-else>
      <Header fromPage="Setting" title="Gift Cards" subtitle="Manage Gift Cards" toPage="/setting"
        centerPage="/setting/gift-card" :crossIcon="false" :headerBtnContain="false" :notificationUser="true" />
      <div class="card-container">
        <v-card class="card-left" v-if="isMobile ? (currentView === 'manage-giftcard' ? true : false) : true">
          <MobileHeader title="Manage Gift Cards" toPage="/setting/gift-card" :count="giftCards.length" />
          <template v-slot:title>
            <div class="card-title-text title">
              Manage Gift Cards
              <div class="-round-indicator">
                <span class="-round-indicator-text">
                  {{ giftCards.length }}
                </span>
              </div>
            </div>
          </template>
          <v-card-text class="searchBox">
            <div class="search-container">
              <input placeholder="Search..." type="search" v-model.trim="searchTerm" />
              <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
            </div>
          </v-card-text>
          <div class="left-card-container">
            <div class="client-list-container">
              <div v-if="giftCardLoading" class="ph-1 pv-1">
                <div v-for="item in Array.from({ length: 12 }, (_, index) => ({ id: index }))"
                  class="skeleton skeleton-text skeleton-text__body" />
              </div>
              <v-list-item @click=" getActiveValue(item)"
                :class="item?.id === activeValue && !isMobile && 'left-list-selected'" class="client-list-item" v-ripple
                v-for="(item, index) in filteredGiftCards.length
                  ? filteredGiftCards
                  : giftCards" :key="item.id">
                <div class="client-list divider" @click="giftCardDetailHandler(index)">
                  <div class="image">
                    <img src="../../../../assets/images/setting-icons/giftcard.png" alt="" width="26" />
                  </div>
                  <div class="client-info">
                    <h3 class="client-name capitalize-first">
                      {{ item.name }}
                    </h3>
                    <h3 class="price">
                      {{ businessState?.currency }}{{ item.price }}
                    </h3>
                  </div>
                </div>
              </v-list-item>
              <v-list-item v-if="giftCards?.length === 0">
                <h3 v-if="!giftCardLoading" class="client-name text-center">
                  No Data Found
                </h3>
              </v-list-item>
            </div>
            <NuxtLink to="/setting/gift-card/add-giftcard" v-if="isPermissionGrantHandler('add_gift_card')">
              <v-btn class="fab-icon visible-desktop" color="#002478" icon="mdi-plus" />
              <v-btn class="fab-icon desktop-hide" color="#002478" icon="mdi-plus" />
            </NuxtLink>
          </div>
        </v-card>
        <v-card class="card-right"
          :class="isMobile ? (currentView === 'manage-giftcard-details' ? 'active' : '') : true">

          <MobileHeader :stateBack="true" v-on:update-child="currentViewUpdate" blank_end=" "
            title="Manage Gift Cards" />
          <div v-if="giftCardLoading" class="ph-1 pv-1">
            <div v-for="item in Array.from({ length: 12 }, (_, index) => ({ id: index }))"
              class="skeleton skeleton-text skeleton-text__body" />
          </div>
          <div :class="giftCardLoading && 'loading-none'" class="No-Discount" v-if="giftCards?.length === 0">
            <EmptyPage image="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/gift.png"
              text="No Gift Cards Created Yet!"
              subText="Create customized Gift Cards for your clients. You'll be able to add the Gift Card they select to their purchase at Checkout and redeem it for eligible services going forward." />
          </div>
          <div v-if="giftCards?.length !== 0">
            <div class="top d-flex justify-center">
              <div />
              <div class="card-title-text mmT-1">
                <div class="capitalize-first">{{ giftCard?.name }}</div>
              </div>
              <div @click="() => navigateTo(`/setting/gift-card/edit-manage-giftcard/${giftCard?.id}`)"
                v-if="isPermissionGrantHandler('edit_gift_card')">
                <v-btn class="client-edit">
                  <v-icon icon="mdi-pencil" size="22" color="#002478" />
                </v-btn>
              </div>
            </div>
            <div class="package-member position-relative">
              <div class="package-detail">
                <div>
                  <p class="number">Occasion</p>
                  <h3 class="data-">{{ occasionValue }}</h3>
                </div>
                <div>
                  <p class="number">Amount</p>
                  <h3 class="data-">{{ businessState?.currency }}{{ giftCard?.price }}</h3>
                </div>
                <div>
                  <p class="number">Value</p>
                  <h3 class="data-">{{ businessState?.currency }}{{ giftCard?.value }}</h3>
                </div>
                <div>
                  <p class="number">Tax Rate</p>
                  <h3 class="data-">
                    {{
                      Number(giftCard?.charge_service_tax) ? "Charge service tax" : "No service tax"
                    }}
                  </h3>
                </div>
                <div>
                  <p class="number">Expiration</p>
                  <h3 class="data-">
                    {{
                      serviceExpireTimeItems?.find(
                        ({ value }) =>
                          value === Number(giftCard?.service_expiration_time)
                      )?.title ?? "No Expiration Time Found"
                    }}
                  </h3>
                </div>
                <div class="hide m-show">
                  <button class="condition-text" @click="sidePopUpHandler">Terms & Condition</button>
                </div>
                <div></div>
                <div class="desktop-show">
                  <button class="condition-text" @click="sidePopUpHandler">Terms & Condition</button>
                </div>
              </div>
            </div>

            <div class="service">
              <v-tabs v-model="tab">
                <v-tab value="one" style="color: var(--primary-color) !important;">Valid Services
                  <div class="-round-indicator">
                    <span class="-round-indicator-text">
                      {{ selectedServices.flatMap((item) => item.services).length }}
                    </span>
                  </div>
                </v-tab>
              </v-tabs>
              <div class="table-container">
                <div class="table-inner">
                  <TableService v-for="itemData in filteredServices.length ? filteredServices : selectedServices"
                    :key="itemData.id" :name="itemData.name" :color="itemData.color"
                    :service-count="itemData.services.length" :services="itemData.services" />
                </div>
              </div>
              <v-btn class=" save-btn">
                <span class="btn-contained-text"> Save </span>
              </v-btn>
            </div>
          </div>
        </v-card>
      </div>
    </div>

    <div class="side-bar-container select-appointment-sidebar" v-if="trimsCondition">
      <v-card>
        <div class="sidebar-header">
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="trimsCondition = false"></v-icon>
          <p class="card-title-text">Gift Card Terms & Conditions</p>
          <p></p>
        </div>
        <div class="sidebar-card-content">
          <div class="sidebar-card-main">
            <p v-html="giftCard?.terms_and_condition"></p>
          </div>
        </div>
      </v-card>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import Header from "@/components/reusable/header.vue";
import TableService from "~/components/reusable/tableService.vue";
import EmptyPage from "~/components/reusable/emptyPage.vue";
import { isMobileFun } from "@/utils/isMobile";

useHead({ title: "Settings/GiftCard/Manage Gift Card" });

const { listGiftCard, getGiftCardOccasionList } = useGiftCard();
const { getServiceCategoryWithServices } = useService();
const isMobile = isMobileFun();

const businessState = ref('');
const giftCards = ref([]);
const allGiftCards = ref([]);
const giftCard = ref(null);
const selectedServices = ref([]);
const categoryWithServices = ref([]);
const searchTerm = ref("");
const filteredGiftCards = ref([]);
const currentView = ref("manage-giftcard");
const trimsCondition = ref(false);
const occasions = ref([]);
const searchService = ref("");
const filteredServices = ref([]);
const activeValue = ref(1);
const giftCardLoading = ref(false);
const serviceExpireTimeItems = ref([
  { title: "Never", value: 0 },
  { title: "After 1 month", value: 1 },
  { title: "After 2 month", value: 2 },
  { title: "After 3 month", value: 3 },
  { title: "After 4 month", value: 4 },
  { title: "After 5 month", value: 5 },
  { title: "After 6 month", value: 6 },
  { title: "After 7 month", value: 7 },
  { title: "After 8 month", value: 8 },
  { title: "After 9 month", value: 9 },
  { title: "After 10 month", value: 10 },
  { title: "After 11 month", value: 11 },
  { title: "After 12 month", value: 12 },
]);

const sidePopUpHandler = async () => {
  trimsCondition.value = true;
};

const currentViewUpdate = () => {
  if (currentView.value == "manage-giftcard-details") {
    currentView.value = "manage-giftcard";
  } else {
    currentView.value = "manage-giftcard-details";
  }
}

const getFilterData = (data) =>
  categoryWithServices.value
    .map((cat) => ({
      ...cat,
      services: cat.services.filter((service) =>
        data?.some((item) => item.category_id === service.category_id && item.id === service.id)
      ),
    }))
    .filter(({ services }) => services.length > 0);

const getActiveValue = (item) => {
  currentViewUpdate();
  activeValue.value = item.id;
}

const giftCardDetailHandler = async (index) => {
  giftCard.value = giftCards.value[index];
  selectedServices.value = getFilterData(giftCard.value.services);
};

const occasionValue = computed(
  () => occasions.value.find((item) => Number(item.id) === Number(giftCard.value?.occasions_id))?.name
);

watch(
  () => searchTerm.value,
  () => {
    if (searchTerm.value.length >= 0) {
      const keyword = searchTerm.value.toLowerCase();
      filteredGiftCards.value = allGiftCards.value.filter(({ name }) =>
        name.toLowerCase().includes(keyword)
      );
      if (filteredGiftCards.value.length) {
        giftCards.value = filteredGiftCards.value;
        giftCard.value = filteredGiftCards.value[0];
        selectedServices.value = getFilterData(
          giftCard.value.services
        );
      }
      else {
        filteredGiftCards.value = [];
        giftCards.value = [];
      }
    } else {
      filteredGiftCards.value = allGiftCards.value;
      giftCards.value = allGiftCards.value;
      giftCard.value = giftCards.value[0];
      selectedServices.value = getFilterData(
        giftCard.value.services
      );
    }
  }
);

watch(
  () => searchService.value,
  () => {
    let keyword = searchService.value.toLowerCase();
    filteredServices.value =
      searchService.value.length >= 3 ? selectedServices.value
        .map((cat) => ({
          ...cat,
          services: cat.services.filter(({ name }) =>
            name.toLowerCase().includes(keyword)
          ),
        }))
        .filter(({ services }) => services.length > 0) : [];
  }
);

onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  giftCardLoading.value = true
  const { data } = await listGiftCard();
  const { data: occasionData } = await getGiftCardOccasionList();
  const { data: servicesData } = await getServiceCategoryWithServices();
  occasions.value = occasionData;
  giftCards.value = data;
  allGiftCards.value = data;
  giftCard.value = data[0];
  activeValue.value = data[0]?.id;
  categoryWithServices.value = servicesData;
  selectedServices.value = getFilterData(
    data[0]?.services
  );
  giftCardLoading.value = false
});
</script>

<style scoped src="../../../client/client.css" />
<style scoped src="../../package/manage-package/manage-package.css" />
<style scoped src="../../membership/manage-membership/manage-membership.css" />
<style scoped src="./manage-giftcard.css" />
<style scoped src="../../add-ons/add-ons.css" />
<style scoped src="../../location/location.css" />
<style scoped src="../../resource/resource.css" />
<style scoped>
.jc-start {
  justify-content: start !important;
}

.loading-none {
  display: none;
}

.No-Discount {
  margin-left: 0%;
  margin-top: 20%;
  padding: 0 12rem;
}

:deep(.v-tab__slider) {
  opacity: 1 !important;
  color: var(--primary-color) !important;
}

:deep(.v-btn__content) {
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-bold) !important;
  text-transform: capitalize !important;
}

.client-list-item {
  padding: 0.3rem 0.6rem 0.3rem 0 !important;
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

.hide {
  display: none;
}

@media (max-width: 950px) {
  .table-container {
    height: 100vh;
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

  .desktop-show {
    display: none;
  }

  .package-detail {
    height: 14rem !important;
  }

  .package-detail div {
    margin-bottom: 1rem !important;
  }

  .table-inner {
    height: calc(100vh - 33rem);
    padding: 1rem 0 2rem 0;
  }

  .main {
    height: calc(100vh - 2rem);
  }

  .save-btn {
    font-size: var(--font-size-small) !important;
  }

  .btn-contained-text {
    font-size: var(--font-size-small) !important;
    font-weight: var(--font-weight-bold) !important;
  }

  .m-hide {
    display: none;
  }

  .manage-gift-edit {
    display: block !important;
    left: 25rem !important;
    z-index: 99999 !important;
    position: absolute !important;
    top: 1rem !important;
  }

  .hide {
    display: block !important;
  }

  .client-edit {
    display: block !important;
  }

  .manage-search-container {
    margin: 1rem !important;
  }

  .card-container {
    height: calc(100vh - 6rem) !important;
  }

  .condition-text {
    padding: 0 !important;
  }

  .mmT-1 {
    margin-top: 5rem;
  }

  .card-container {
    margin-top: 0 !important;
  }

  .searchBox {
    margin-top: 4.5rem;
  }
}
</style>
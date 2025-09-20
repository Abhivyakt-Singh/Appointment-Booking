<template>
  <div class="main">
    <NewHeader fromPage="Setting" title="Gift Cards" subtitle="Purchase Gift Cards" toPage="/setting"
      toCenterPage="/setting/gift-card" rightArrow="true" />
    <div class="card-container">
      <v-card class="card-left" v-if="isMobile ? (currentView === 'purchase-giftcard' ? true : false) : true">
        <MobileHeader title="Purchased Gift Card" toPage="/setting/gift-card"
          :count="purchaseGiftCard?.length + customGiftCard?.length || ''" />
        <template v-slot:title>
          <div class="card-title-text title">Purchased Gift Cards
            <div class="-round-indicator">
              <span class="-round-indicator-text">
                {{ purchaseGiftCard?.length + customGiftCard?.length || "" }}
              </span>
            </div>
          </div>
        </template>
        <v-card-text>
          <div class="search-container">
            <input placeholder="Search..." type="search" v-model.trim="searchTerm" />
            <v-icon icon="mdi-magnify" size="22" color="#566A7F"></v-icon>
          </div>
        </v-card-text>
        <div class="left-card-container">
          <div class="client-list-container m-pb-purchase">
            <div v-if="giftCardLoading" class="ph-1 pv-1">
              <div v-for="item in Array.from({ length: 12 }, (_, index) => ({ id: index }))" class="skeleton skeleton-text skeleton-text__body"></div>
            </div>
            <v-list-item class="client-list-item" :class="item?.id === activeValue && !isMobile && 'left-list-selected'"
              v-ripple v-for="item in purchaseGiftCard" :key="items.id" @click="getActiveValue(item, 0)">
              <div class="client-list divider">
                <!-- <img
                  src="~/assets/images/manage-giftcard.png"
                  alt=""
                  width="26"
                /> -->
                <div class="image">
                  <img src="../../../../assets/images/setting-icons/giftcard.png" alt="" width="26" />
                </div>
                <div class="client-info">
                  <div>
                    <h3 class="client-name capitalize-first">
                      {{ item.name }}
                    </h3>
                    <h4 v-for="holder in item.purchased_giftcard_detail" class=" capitalize-first holder-name">{{
                      holder?.card_holder }}</h4>
                  </div>
                  <h3 class="price">
                    {{ businessState?.currency }}{{ item.price }}
                  </h3>
                </div>
              </div>
            </v-list-item>

            <v-list-item class="client-list-item" :class="item?.id === activeValue && !isMobile && 'left-list-selected'"
              v-ripple v-for="item in customGiftCard" :key="items.id" @click="getActiveValue(item, 1)">
              <div class="client-list divider">
                <div class="image">
                  <img src="../../../../assets/images/setting-icons/giftcard.png" alt="" width="26" />
                </div>
                <div class="client-info">
                  <div>
                    <h3 class="client-name capitalize-first">
                      Custom
                    </h3>
                    <h4 class=" capitalize-first holder-name">{{ item.Recipient_fname }} {{ item.Recipient_lname }}</h4>
                  </div>
                  <h3 class="price">
                    {{ businessState?.currency }}{{ item.amount }}
                  </h3>
                </div>
              </div>
            </v-list-item>

            <v-list-item v-if="purchaseGiftCard?.length === 0 && customGiftCard?.length === 0">
              <h3 v-if="!giftCardLoading" class="client-name text-center">
                No Data Found
              </h3>
            </v-list-item>
          </div>
          <NuxtLink to="/setting/gift-card/add-giftcard">
            <v-btn class="fab-icon visible-desktop" color="#002478" icon="mdi-plus" />
            <v-btn class="fab-icon desktop-hide" color="#002478" icon="mdi-plus" />
          </NuxtLink>
        </div>
      </v-card>
      <v-card class="card-right"
        :class="isMobile ? (currentView === 'purchase-giftcard-details' ? 'active' : '') : true">
        <MobileHeader :stateBack="true" v-on:update-child="currentViewUpdate" blank_end=" "
          title="Purchased Gift Card" />
        <div v-if="giftCardLoading" class="ph-1 pv-1">
          <div v-for="item in Array.from({ length: 12 }, (_, index) => ({
            id: index,
          }))" class="skeleton skeleton-text skeleton-text__body"></div>
        </div>
        <div :class="giftCardLoading && 'loading-none'" class="No-Discount"
          v-if="purchaseGiftCard?.length === 0 && customGiftCard?.length === 0">
          <EmptyPage image="/_nuxt/assets/images/setting-icons/gift.png" text="No Gift Cards Purchased Yet!"
            subText="" />
        </div>
        <div v-if="purchaseGiftCard?.length !== 0">
          <div class="top d-flex jc-c mx-auto">
            <div v-if="!giftCardLoading">
              <div class="card-title-text capitalize-first">{{ giftCardType == 0 ? giftCardById?.name : 'Custom' }}
              </div>
              <p class="status">Active</p>
            </div>
          </div>
          <div v-for="item in giftCardType == 0 ? giftCardById?.purchased_giftcard_detail : 1"
            class="package-member position-relative">
            <div class="package-detail">
              <div>
                <p class="number">Card Holder Name</p>
                <h3 class="data- capitalize-first">{{ giftCardType == 0 ? item?.card_holder : giftCardById.Recipient_fname + ' ' + giftCardById.Recipient_lname }}</h3>
              </div>
              <div>
                <p class="number">Card Number</p>
                <h3 class="data-">{{ giftCardType == 0 ? item?.giftcard_number : '-' }}</h3>
              </div>
              <div>
                <p class="number">Value</p>
                <h3 class="data-">
                  {{ businessState?.currency }}{{  giftCardType == 0 ? item?.value : giftCardById.amount }}
                </h3>
              </div>
              <div>
                <p class="number">Balance</p>
                <h3 class="data-">
                  {{ businessState?.currency }}{{ giftCardType == 0 ? item?.balance : giftCardById.balance }}
                </h3>
              </div>
              <div>
                <p class="number">Valid From</p>
                <h3 class="data-">{{ formatCreatedAt(item?.delivery_date?.slice(0, 10)) }}</h3>
              </div>
              <div>
                <p class="number">Expiry Date</p>
                <h3 v-if="giftCardType == 1 || item.service_expiration_time === 'Never'" class="data-">Never</h3>
                <h3 v-if="item.service_expiration_time !== 'Never'" class="data-">{{
                  formatCreatedAt(item.service_expiration_time.slice(0, 10)) }}
                </h3>
              </div>
              <div>
                <p class="number">Redeemed</p>
                <h3 v-if="item?.total_redeemed" class="data-">{{ businessState?.currency }}{{ item?.total_redeemed }}
                </h3>
                <h3 v-if="giftCardType == 0 && !item?.total_redeemed" class="data-">{{ businessState?.currency }}0</h3>
                <h3 v-if="giftCardType == 1" class="data-">{{ businessState?.currency }} {{ giftCardById.amount -
                  giftCardById.balance }}</h3>
              </div>
            </div>
            <img src="~/assets/images/gift-right.png" alt="" class="box-icon" />
          </div>
          <div v-if="!giftCardLoading" class="service">
            <v-card>
              <v-tabs v-model="tab">
                <v-tab value="one">Valid Services
                  <div class="-round-indicator">
                    <span class="-round-indicator-text">
                      {{ Object.keys(giftCardById?.services || {}).length }}
                    </span>
                  </div>
                </v-tab>
                <v-tab value="two">History</v-tab>
              </v-tabs>

              <v-card-text class="tab pt-0">
                <v-window v-model="tab">
                  <v-window-item value="one">
                    <div class="table-container">
                      <div v-for="(services, category) in giftCardById?.services" class="table-inner">

                        <div class="card-title-text card-tittle- text-start capitalize-first"
                          style="align-items: center">
                          <p
                            style="max-width: 20vw; text-overflow: ellipsis; white-space: nowrap; overflow-y: visible; overflow-x: hidden; vertical-align: center; padding: 0.5rem 0">
                            {{ category }}
                          </p>
                          <div class="-round-indicator" v-if="giftCardType == 0">
                            <span class="-round-indicator-text">
                              {{ services?.length }}
                            </span>
                          </div>
                        </div>
                        <table class="resource-table staff-table">
                          <tbody class="staff-tbody">
                            <tr class="table-row-mobile mobileHide" v-for="item in services" :key="item.id">
                              <td class="green-border td-one" :style="{ paddingLeft: '1rem', margin: '1rem 0' }">
                                <div class="capitalize-first" style="padding: 0.3rem 0">
                                  {{ item.service_name }}
                                </div>
                              </td>
                              <td class="td-two end__ from__pricing">{{ item?.duration }}min</td>
                              <td class="td-three" style="padding-left: 1rem">From {{ businessState?.currency }}{{
                                item?.price_type }}</td>
                            </tr>
                            <tr v-ripple class="table-row-mobile desktopHide" v-for="item in services" :key="item.id">
                              <td class="green-border td-one">
                                <div class="capitalize-first">
                                  {{ item?.service_name }}
                                </div>
                              </td>
                              <td class="td-three" style="padding-left: 1rem">
                                From {{ businessState?.currency }}{{ item?.price_type }}
                              </td>

                              <td class="td-two" style="padding-left: 1.2rem; text-align: start;">
                                {{ item?.duration }}min
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div style="height: 5vh" />

                      <div class="table-inner" v-if="giftCardType == 1">
                        <div class="card-title-text card-tittle- text-start capitalize-first">
                          Use for all services
                        </div>
                      </div>

                    </div>
                    <div class="text-center service_btn edit-service edit-working" v-if="giftCardType == 0"
                      @click="visible = !visible">
                      Add new services
                    </div>
                  </v-window-item>

                  <v-window-item value="two">
                    <v-table class="history-table">
                      <thead>
                        <tr>
                          <th class="text-left">Date & Time</th>
                          <th class="text-left">Purchasing Client</th>
                          <th class="text-left">Owner Client</th>
                          <th class="text-left">Balance</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="item in giftCardById?.history" :key="item.name">
                          <td>{{ formatDateTime(item.created_at) }}</td>
                          <td class="capitalize-first">{{ item?.purchasing_client }}</td>
                          <td class="capitalize-first">{{ item?.owner_name }}</td>
                          <td>{{ businessState?.currency }}{{ item.amount }}</td>
                        </tr>
                      </tbody>
                    </v-table>
                  </v-window-item>
                </v-window>
              </v-card-text>
            </v-card>
          </div>
        </div>
      </v-card>
    </div>
    <div class="side-bar-container" v-if="visible">
      <v-card>
        <div class="sidebar-header">
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="clickable" />
          <p class="card-title-text">Add Extra Services</p>
          <p></p>
        </div>
        <div class="sidebar-card-main pt-6">
          <v-select class="mb-6" v-model="favorites" :items="services" label="Select service group" multiple
            persistent-hint variant="outlined" />
          <v-text-field density="comfortable" type="number" class="details-input mb-6" color="#002478" model-value=""
            label="Quantity to add" variant="outlined" />
          <v-text-field density="comfortable" type="date" class="details-input mb-6" color="#002478" model-value=""
            label="Expiration" variant="outlined" />
        </div>
        <div class="select-service-btn-container">
          <v-btn color="#002478" class="select-service-btn"> Add </v-btn>
        </div>
      </v-card>
    </div>

    <div class="side-bar-container select-appointment-sidebar" v-if="trimsCondition">
      <v-card>
        <div class="sidebar-header">
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="trimsCondition = false" />
          <p class="card-title-text">Gift Card Terms & Conditions</p>
          <p />
        </div>
        <div class="sidebar-card-content" v-for="item in giftCardById?.purchased_giftcard_detail">
          <div class="sidebar-card-main">
            <p>{{ item?.terms_and_condition }}</p>
          </div>
        </div>
      </v-card>
    </div>
  </div>
</template>

<script>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import NewHeader from "../../../../components/setting/newHeader.vue";
import EmptyPage from "~/components/reusable/emptyPage.vue";

useHead({ title: "Settings/GiftCard/Purchase Gift Card" });

export default {
  components: {
    MobileHeader,
    NewHeader,
  },
  methods: {
    clickable: function () {
      this.visible = false;
    },
  },
  data() {
    return {
      visible: false,
      items: [
        { id: 1, name: "StyleMe Gift Card", price: "$20" },
        { id: 2, name: "Spa Gift Card", price: "$15" },
      ],
      table: [
        {
          id: 1,
          name: "Knotless Box Braids",
          time: "180 Min",
          price: "From $25",
        },
        { id: 2, name: "Item 2", time: "180 Min", price: "From $25" },
        { id: 3, name: "Item 3", time: "180 Min", price: "From $25" },
        { id: 4, name: "Item 4", time: "180 Min", price: "From $25" },
        { id: 5, name: "Item 5", time: "180 Min", price: "From $25" },
      ],
      history: [
        {
          id: 1,
          time: "10/02/2023  -  04:30 PM",
          status: "Redeemed",
          price: "$20",
        },
        {
          id: 2,
          time: "10/02/2023  -  04:30 PM",
          status: "Redeemed",
          price: "$30",
        },
      ],
    };
  },
};
</script>

<script setup>
import { isMobileFun } from "@/utils/isMobile";
import moment from 'moment';

const { getGiftCardPurchase } = useGiftCard();
const isMobile = isMobileFun();
const businessState = ref('');
const currentView = ref("purchase-giftcard");
const trimsCondition = ref(false);
const searchTerm = ref("");
const activeValue = ref(null)
const giftCardById = ref(null);
const giftCardType = ref(0);
const tab = ref(0);
const purchaseGiftCard = ref(null);
const allPurchaseGiftCard = ref(null);
const customGiftCard = ref(null);
const allCustomGiftCard = ref(null);
const giftCardLoading = ref(false);

const currentViewUpdate = () => {
  if (currentView.value == "purchase-giftcard-details") {
    currentView.value = "purchase-giftcard";
  } else {
    currentView.value = "purchase-giftcard-details";
  }
}

const getActiveValue = (item, type) => {
  currentViewUpdate()
  activeValue.value = item.id;
  if (type == 0) {
    giftCardType.value = 0;
    giftCardById.value = purchaseGiftCard.value.find((card) => card.id === item.id);
  } else {
    giftCardType.value = 1;
    giftCardById.value = customGiftCard.value.find((card) => card.id === item.id);
    giftCardById.value.history.forEach(e => {
      e.purchasing_client = giftCardById.value.Recipient_fname + ' ' + giftCardById.value.Recipient_lname;
      e.owner_name = giftCardById.value.Recipient_fname + ' ' + giftCardById.value.Recipient_lname;
    });
  }
}

const formatCreatedAt = (createdAt) => {
  return moment(createdAt).format('D MMM YYYY');
};

const formatDateTime = (createdAt) => {
  return moment(createdAt).format('MM/DD/YYYY - hh:mm A');
};

onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  giftCardLoading.value = true
  const { data, custom } = await getGiftCardPurchase();
  purchaseGiftCard.value = data;
  allPurchaseGiftCard.value = data;
  customGiftCard.value = custom;
  allCustomGiftCard.value = custom;
  const singleCardId = data[0]?.id
  giftCardById.value = data[0];
  activeValue.value = singleCardId
  giftCardLoading.value = false
});

// Search gift cards
watch(
  () => searchTerm.value,
  () => {
    if (searchTerm.value.length >= 0) {
      let keyword = searchTerm.value.trim().toLowerCase();

      // Filter purchase gift cards
      purchaseGiftCard.value = allPurchaseGiftCard.value.filter(
        ({ name, purchased_giftcard_detail }) => name.toLowerCase().includes(keyword) ||
          purchased_giftcard_detail[0].card_holder.toLowerCase().includes(keyword)
      );

      // Filter custom gift cards
      customGiftCard.value = allCustomGiftCard.value.filter(
        ({ Recipient_fname, Recipient_lname }) =>
          Recipient_fname.toLowerCase().includes(keyword) ||
          Recipient_lname.toLowerCase().includes(keyword)
      )
    } else {
      purchaseGiftCard.value = allPurchaseGiftCard.value;
      customGiftCard.value = allCustomGiftCard.value;
    }
  }
);
</script>

<style scoped>
.client-list-item {
  padding: 0.3rem 0.6rem 0.3rem 0 !important;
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

.pt-0 {
  padding-top: 0 !important;
}

.table-row-mobile td:first-child {
  display: flex;
  justify-self: flex-start;
}

.from__pricing {
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-normal);
}

.resource-table tbody tr td:first-child {
  padding: 0.5rem !important;
}

.service_btn {
  bottom: 0rem !important;
  padding: 1.2rem 1rem !important;
  border-radius: 0.6rem !important;
}

.table-container {
  height: calc(100vh - 36rem) !important;
  padding-bottom: 1rem;
}

:deep(.history-table tbody tr td:nth-child(4)) {
  font-size: var(--font-size-medium) !important;
  font-weight: var(--font-weight-semibold) !important;
  color: var(--primary-color) !important;
}

.history-table tbody tr td {
  font-size: var(--font-size-medium);
  color: var(--black-text-color);
  font-weight: var(--font-weight-normal) !important;
}

.table-inner {
  height: fit-content !important;
  padding-bottom: 1rem !important;
}

.hide {
  display: none;
}

.holder-name {
  color: var(--black-text-color) !important;
}

.table-inner {
  overflow-y: scroll !important;
}

.No-Discount {
  margin-left: 0%;
  margin-top: 20%;
  padding: 0 12rem;
}

.client-list-container {
  padding: 1rem !important;
}

.left-card-container {
  overflow-y: scroll;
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

  .m-show {
    display: block !important;
  }

  .desktop-show {
    display: none;
  }

  .desktop-hide {
    display: none !important;
  }

  .package-detail {
    height: 21rem !important;
  }

  .package-detail div {
    margin-bottom: 1rem !important;
  }

  .service_btn {
    bottom: 1rem !important;
    position: fixed !important;
  }

  .edit-service {
    width: 93%;
  }

  .text-start {
    justify-content: flex-start !important;
    align-items: center !important;
  }

  .history-table tbody tr td {
    font-size: 1.2rem !important;
  }

  .holder-name {
    color: var(--black-text-color) !important;
    font-size: 0.9rem;
  }

  :deep(.v-table .v-table__wrapper > table > thead > tr > th) {
    font-size: 1.2rem !important;
  }

  :deep(.v-table > .v-table__wrapper > table > tbody > tr > td, .v-table > .v-table__wrapper > table > tbody > tr > th, .v-table > .v-table__wrapper > table > thead > tr > td, .v-table > .v-table__wrapper > table > thead > tr > th, .v-table > .v-table__wrapper > table > tfoot > tr > td, .v-table > .v-table__wrapper > table > tfoot > tr > th) {
    padding: 0 8px !important;
  }

  :deep(.v-table__wrapper) {
    overflow-x: hidden !important;
  }

  .table-container {
    height: calc(100vh - 43rem) !important;
  }

  .condition-text {
    padding: 0 !important;
  }

  .client-list-container {
    height: calc(100vh - 10rem) !important;
  }
}
</style>
<style scoped src="../../../client/client.css" />
<style scoped src="../../package/manage-package/manage-package.css" />
<style scoped src="../manage-giftcard/manage-giftcard.css" />
<style scoped src="./purchase-giftcard.css" />
<style scoped src="../../add-ons/add-ons.css" />
<style scoped src="../../location/location.css" />
<style scoped src="../../resource/resource.css" />
<style scoped src="../../membership/manage-membership/manage-membership.css" />
<style scoped src="../../../staff/staff.css" />
<style scoped src="../../../setting/membership/purchase-membership/purchase-membership.css" />
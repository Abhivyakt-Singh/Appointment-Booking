<template>
  <div class="main">
    <Header fromPage="Setting" title="Package" subtitle="Purchase Packages" toPage="/setting"
      centerPage="/setting/package" :crossIcon="false" :headerBtnContain="false" :notificationUser="true" />
    <div class="card-container">
      <v-card class="card-left rounded" v-if="isMobile ? (currentView === 'purchased-package' ? true : false) : true">
        <MobileHeader title=" Purchased Packages" toPage="/setting/package" :count="purchasePackage?.length" />
        <template v-slot:title>
          <div class="card-title-text title">Purchased Packages
            <div class="-round-indicator">
              <span class="-round-indicator-text">
                {{ purchasePackage?.length }}
              </span>
            </div>
          </div>
        </template>
        <v-card-text>
          <div class="search-container">
            <input placeholder="Search..." type="search" v-model="searchTerm" />
            <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
          </div>
        </v-card-text>
        <div class="left-card-container">
          <div class="client-list-container">
            <div v-if="packageLoading" class="ph-1 pv-1">
              <div v-for="item in Array.from({ length: 12 }, (_, index) => ({ id: index }))"
                class="skeleton skeleton-text skeleton-text__body" />
            </div>
            <v-list-item @click="currentViewUpdate(), getActiveValue(item)" class="client-list-item"
              :class="item?.id === activeValue && !isMobile && 'left-list-selected'" v-ripple
              v-for="item in purchasePackage" :key="item.id">
              <div class="client-list divider">
                <div class="image">
                  <img src="../../../../assets/images/setting-icons/package.png" alt="" width="26" />
                </div>
                <div class="client-info">
                  <div>
                    <h3 class="client-name capitalize-first">
                      {{ item.name }}
                    </h3>
                    <h4 class=" capitalize-first holder-name">
                      {{ item?.package_detail?.Recipient_fname }} {{ item?.package_detail?.Recipient_lname }}
                    </h4>
                  </div>
                  <h3 class="price">
                    {{ businessState?.currency }}{{ item.price }}
                  </h3>
                </div>
              </div>
            </v-list-item>
            <v-list-item v-ripple v-if="purchasePackage?.length === 0">
              <h3 v-if="!packageLoading" class="client-name text-center">
                No Data Found
              </h3>
            </v-list-item>
          </div>
        </div>
      </v-card>
      <v-card class="card-right rounded"
        :class="isMobile ? (currentView === 'purchased-package-details' ? 'active' : '') : true">
        <div class="No-Discount" v-if="purchasePackage?.length === 0">
          <EmptyPage image="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/shop.png"
            text="No Packages Purchased Yet!" />
        </div>
        <MobileHeader :stateBack="true" v-on:update-child="currentViewUpdate" blank_end=" "
          :title="packageById?.name" />
        <div v-if="packageLoading" class="ph-1 pv-1">
          <div v-for="item in Array.from({ length: 12 }, (_, index) => ({ id: index }))"
            class="skeleton skeleton-text skeleton-text__body" />
        </div>
        <div v-if="purchasePackage?.length !== 0">
          <div class="top d-flex justify-space-between">
            <p />
            <div class="card-title-text capitalize-first ">{{ packageById?.name }}</div>
            <p />
          </div>
          <div v-if="!packageLoading" class="package-detail position-relative">
            <div>
              <p class="number">Package Number</p>
              <h3 class="data-">{{ packageById?.package_detail?.id }}</h3>
            </div>
            <div>
              <p class="number">Card Holder Name</p>
              <h3 class="data- capitalize-first">
                {{ packageById?.package_detail?.Recipient_fname }} {{ packageById?.package_detail?.Recipient_lname }}
              </h3>
            </div>

            <div>
              <p class="number">Balance</p>
              <h3 class="data-">
                {{ packageById?.package_detail?.balance }}/{{ packageById?.package_detail?.total_qty }}
              </h3>
            </div>
            <div>
              <p class="number">Purchase Date</p>
              <h3 class="data-">{{ formatCreatedAt(packageById?.package_detail?.delivery_date) }}</h3>
            </div>
            <div>
              <p class="number">Expiration</p>
              <h3 class="data-"
                v-if="formatCreatedAt(packageById?.package_detail?.delivery_date) != formatCreatedAt(packageById?.package_detail?.expiry_date)">
                {{ formatCreatedAt(packageById?.package_detail?.expiry_date) }}</h3>
              <h3 class="data-"
                v-if="formatCreatedAt(packageById?.package_detail?.delivery_date) == formatCreatedAt(packageById?.package_detail?.expiry_date)">
                Never</h3>
            </div>
            <div>
              <p class="number">Price</p>
              <h3 class="data-">{{ businessState?.currency }}{{ packageById?.package_detail?.price }}</h3>
            </div>
            <img src="~/assets/images/shippingbox.png" alt="" class="box-icon" />
          </div>
          <div class="service">
            <v-card v-if="!packageLoading" class="card-tabs">
              <v-tabs v-model="tab">
                <v-tab value="one">Valid Services
                  <div class="-round-indicator">
                    <span class="-round-indicator-text">
                      {{ packageById?.package_service?.length }}
                    </span>
                  </div>
                </v-tab>
                <v-tab value="two">History</v-tab>
              </v-tabs>

              <v-card-text class="tab purchase-tab">
                <v-window v-model="tab">
                  <v-window-item value="one">
                    <v-table class="manage-table">
                      <thead>
                        <tr>
                          <th class="text-left">Service Group</th>
                          <th class="text-left">Remaining</th>
                          <th class="text-left">Group Price</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="item in packageById?.package_service" :key="item.name">
                          <td>
                            <div v-for="(service, index) in item.group_services" :key="service.id" class="service_name">
                              <span class="capitalize-first"> {{ service.name }}</span>
                            </div>
                          </td>
                          <td>{{ item.qty }}</td>
                          <td>{{ businessState?.currency }}{{ item.price }}</td>
                        </tr>
                      </tbody>
                    </v-table>
                    <div
                      class="text-center service_btn blue-font font-weight-bold font-medium cursor-pointer edit-service edit-working"
                      @click="visible = !visible" v-if="isPermissionGrantHandler('add_package')">
                      <v-icon color="#002478">mdi-plus-circle-outline</v-icon> Add new services
                    </div>
                  </v-window-item>

                  <v-window-item value="two">
                    <v-table class="history-table">
                      <tbody>
                        <tr v-if="packageById?.package_history.length !== 0"
                          v-for="item in packageById?.package_history" :key="item.name">
                          <td class="capitalize-first">{{ item?.service.name }}</td>
                          <td>{{ formatCreatedAt(item?.date) }}</td>
                          <td>{{ item?.discription }}</td>
                        </tr>
                        <tr v-if="packageById?.package_history.length === 0">
                          <td class="capitalize-first text-center">
                            <p>No history</p>
                          </td>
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
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="visible = false" />
          <p class="card-title-text">Add Extra Services</p>
          <p />
        </div>
        <div class="sidebar-card-main pt-6">
          <v-select class="mb-6" v-model="favorites" :items="service" label="Select service group" multiple
            persistent-hint variant="outlined" />
          <v-text-field density="comfortable" type="number" class="details-input mb-6" color="#002478" model-value=""
            label="Quantity to add" variant="outlined" />
          <v-text-field density="comfortable" type="date" class="details-input mb-6" color="#002478" model-value=""
            label="Expiration" variant="outlined" />
        </div>
        <div class="select-service-btn-container">
          <v-btn color="#002478" class="select-service-btn">
            <p>Add</p>
          </v-btn>
        </div>
      </v-card>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import Header from "@/components/reusable/header.vue";
import EmptyPage from "~/components/reusable/emptyPage.vue";
import moment from 'moment';
import { isMobileFun } from "@/utils/isMobile";

useHead({ title: "Settings/Package/Purchase Package" });

const isMobile = isMobileFun();
const { getPurchasePackage } = usePackage();

const businessState = ref('');
const tab = ref(null);
const visible = ref(false);
const activeValue = ref(null);
const packageById = ref(null);
const searchTerm = ref("");
const allPurchasePackage = ref([]);
const purchasePackage = ref(null);
const packageLoading = ref(false);
const currentView = ref("purchased-package");
const service = ref([
  { id: 1, name: "Knotless Box Braids", quantity: 1, price: "$20" },
  { id: 2, name: "Knotless Box Braids", quantity: 2, price: "$10" },
]);

const formatCreatedAt = (createdAt) => moment(createdAt).format('D MMMM YYYY');
const currentViewUpdate = () => {
  if (currentView.value == "purchased-package-details") {
    currentView.value = "purchased-package";
  } else {
    currentView.value = "purchased-package-details";
  }
}

const getActiveValue = (item) => {
  activeValue.value = item.id
  packageById.value = purchasePackage.value.find((card) => card.id === item.id);
}

watch(
  () => searchTerm.value,
  () => {
    if (searchTerm.value.length >= 0) {
      let keyword = searchTerm.value.trim().toLowerCase();
      purchasePackage.value = allPurchasePackage.value.filter(
        ({ name, package_detail }) => name.toLowerCase().includes(keyword) || (package_detail.Recipient_fname + " " + package_detail.Recipient_lname).toLowerCase().includes(keyword)
      );
    } else {
      purchasePackage.value = allPurchasePackage.value;
    }
  }
);

onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  packageLoading.value = true
  const { data } = await getPurchasePackage();
  packageLoading.value = false
  purchasePackage.value = data;
  allPurchasePackage.value = data;
  const singleCardId = data[0]?.id
  packageById.value = data[0];
  activeValue.value = singleCardId
  packageLoading.value = false
});
</script>

<style scoped>
:deep(.v-card-item + .v-card-text) {
  padding-top: 1rem !important;
}

.divider {
  border-bottom: none !important;
}

.client-list-item {
  padding: 0.3rem 0.6rem 0.3rem 0 !important;
}

.No-Discount {
  margin-left: 0%;
  margin-top: 20%;
  padding: 0 12rem;
}

.holder-name {
  color: var(--black-text-color) !important;
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-normal);
}

:deep(.manage-table tbody tr td:first-child) {
  font-size: var(--font-size-small) !important;
}

:deep(.manage-table tbody tr td:nth-child(2)) {
  font-size: var(--font-size-small) !important;
}

:deep(.manage-table tbody tr td:nth-child(3)) {
  font-size: var(--font-size-medium) !important;
  font-weight: var(--font-weight-bold) !important;
  color: var(--primary-color) !important;
}

:deep(.history-table tbody tr td:first-child) {
  font-size: var(--font-size-medium) !important;
  font-weight: var(--font-weight-medium) !important;
  color: var(--black-text-color) !important;
}

:deep(.history-table tbody tr td:nth-child(2)) {
  font-size: var(--font-size-small) !important;
}

:deep(.history-table tbody tr td:nth-child(3)) {
  font-size: var(--font-size-small) !important;
  font-weight: var(--font-weight-bold) !important;
}

.service_btn {
  border-radius: 0.6rem;
  font-size: var(--font-size-small) !important;
  font-weight: var(--font-weight-medium) !important;
  padding: 0.5rem;
  bottom: 12rem !important;
}

.client-list-container {
  height: calc(100vh - 17rem) !important;
}

@media (max-width: 950px) {
  .select-service-btn-container {
    bottom: -0.2rem !important;
  }

  .holder-name {
    color: var(--black-text-color) !important;
    font-size: 0.9rem;
  }

  .service_btn {
    bottom: 12.5rem !important;
    margin: 0 1rem !important;
  }

  :deep(.v-card-text) {
    padding: 0 !important;
  }

  :deep(.v-table .v-table__wrapper > table > thead > tr > th) {
    font-size: var(--font-size-small);
    font-weight: var(--font-weight-medium);
    padding: 1rem !important;
  }

  :deep(.manage-table tbody tr td:nth-child(3)) {
    font-size: var(--font-size-small) !important;
    font-weight: var(--font-weight-bold) !important;
  }

  .left-card-container {
    overflow-y: scroll !important;
    height: calc(100vh - 10rem) !important;
  }

  .search-container {
    margin-left: 1rem !important;
    margin-right: 1rem !important;
  }

  .client-list-container {
    height: calc(100vh - 9rem) !important;
  }
}
</style>
<style scoped src="../../../client/client.css" />
<style scoped src="../manage-package/manage-package.css" />
<style scoped src="./purchase-package.css" />
<style scoped src="../../add-ons/add-ons.css" />
<style scoped src="../../../setting/resource/resource.css" />
<style scoped src="../../../setting/location/location.css" />
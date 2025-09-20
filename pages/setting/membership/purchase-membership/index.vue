<template>
  <div class="main">
    <NewHeader fromPage="Setting" title="Membership" subtitle="Purchase-membership" toPage="/setting"
      toCenterPage="/setting/membership" rightArrow="true" />
    <div class="card-container">
      <v-card class="card-left rounded"
        v-if="isMobile ? (currentView === 'purchased-memberships' ? true : false) : true">
        <MobileHeader title="Purchase Membership" toPage="/setting/membership/" :count="purchaseMemberShip?.length" />
        <template v-slot:title>
          <div class="card-title-text title">Purchased Membership
            <div class="-round-indicator">
              <span class="-round-indicator-text">{{ purchaseMemberShip?.length }}</span>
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
            <div v-if="memberShipLoading" class="ph-1 pv-1">
              <div v-for="item in Array.from({ length: 12 }, (_, index) => ({ id: index }))"
                class="skeleton skeleton-text skeleton-text__body" />
            </div>
            <v-list-item @click="currentViewUpdate(), getActiveValue(item)" class="client-list-item"
              :class="item?.id === activeValue && !isMobile && 'left-list-selected'" v-ripple
              v-for="item in purchaseMemberShip" :key="item.id">
              <div class="client-list divider">
                <div class="image">
                  <img src="../../../../assets/images/setting-icons/membership.png" alt="" width="26" />
                </div>
                <div class="client-info">
                  <div>
                    <h3 class="client-name capitalize-first">
                      {{ item?.name }}
                    </h3>
                    <h4 v-for="holder in item.membership_detail" class=" capitalize-first holder-name">{{
                      holder?.card_holder }}</h4>
                  </div>
                  <h3 class="price">
                    {{ businessState?.currency }}{{ item?.price }}
                  </h3>
                </div>
              </div>
            </v-list-item>
            <v-list-item v-if="purchaseMemberShip?.length === 0">
              <h3 v-if="!memberShipLoading" class="client-name text-center">
                No Data Found
              </h3>
            </v-list-item>
          </div>
        </div>
      </v-card>
      <v-card class="card-right rounded"
        :class="isMobile ? (currentView === 'purchased-memberships-details' ? 'active' : '') : true">
        <MobileHeader :stateBack="true" v-on:update-child="currentViewUpdate" blank_end=" " title="Purchase Details" />
        <div v-if="memberShipLoading" class="ph-1 pv-1">
          <div v-for="item in Array.from({ length: 12 }, (_, index) => ({ id: index }))"
            class="skeleton skeleton-text skeleton-text__body"></div>
        </div>
        <div :class="memberShipLoading && 'loading-none'" class="No-Discount" v-if="purchaseMemberShip?.length === 0">
          <EmptyPage image="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/crown-2.png"
            text="No Membership Purchased Yet!" subText="" />
        </div>
        <div v-if="purchaseMemberShip?.length !== 0">
          <div class="top d-flex justify-center" v-for="item in membershipById?.membership_detail">
            <div class="text-center">
              <div class="card-title-text d-flex justify-center card-title-text-purchase "
                style=" text-transform: capitalize;">{{ item?.name }}</div>
              <p class="status">
                <span v-if="item?.service_expiration_time >= currentDate">Active</span>
                <span v-if="item?.service_expiration_time < currentDate">Inactive</span>Next Billing : June 18
              </p>
            </div>
          </div>
          <div v-for="item in membershipById?.membership_detail" class="package-member position-relative">
            <div class="package-detail">
              <div>
                <p class="number">Membership Number</p>
                <h3 class="data-">{{ item?.id }}</h3>
              </div>
              <div>
                <p class="number">Card Holder Name</p>
                <h3 class="data- capitalize-first">{{ item?.card_holder }}</h3>
              </div>
              <div>
                <p class="number">Service Discount</p>
                <h3 class="data-">{{ item?.discount_percentage_service }}%</h3>
              </div>
              <div>
                <p class="number">Balance</p>
                <h3 class="data-">{{ item?.remaining_balance }}/{{ item?.total_qty }}</h3>
              </div>
              <div>
                <p class="number">Start Date</p>
                <h3 class="data-">{{ formatDateTime(item?.delivery_date) }}</h3>
              </div>
              <div>
                <p class="number">Service Expires</p>
                <h3 class="data-">{{ formatDateTime(item?.service_expiration_time) }}</h3>
              </div>
              <div>
                <p class="number">Price </p>
                <h3 v-if="item?.billing_period === '1'" class="data-">
                  {{ businessState?.currency }}{{ item?.price }}/Month
                </h3>
                <h3 v-if="item?.billing_period === '2'" class="data-">
                  {{ businessState?.currency }}{{ item?.price }}/Year
                </h3>
              </div>

              <div>
                <p class="number">Tax Rate</p>
                <h3 class="data-">
                  {{ item?.charce_service_tax === '0' ? "No service tax" : "Charge service tax" }}
                </h3>
              </div>
            </div>
            <button @click="sidePopUpHandler" class="condition-text">Terms & Condition</button>
            <img src="~/assets/images/crown.png" alt="" class="box-icon" />
          </div>
          <div class="service">
            <v-card v-if="!memberShipLoading">
              <v-tabs v-model="tab">
                <v-tab value="one">Valid Services
                  <div class="-round-indicator">
                    <span class="-round-indicator-text">
                      {{ membershipById?.membership_service?.length }}
                    </span>
                  </div>
                </v-tab>
                <v-tab value="two">History</v-tab>
              </v-tabs>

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
                      <tr v-for="item in membershipById?.membership_service" :key="item.name">
                        <td>
                          <div v-for="(service, index) in item.group_services" :key="service.id" class="service_name">
                            <span class="capitalize-first"> {{ service.name }}</span>
                          </div>
                        </td>
                        <td>{{ item.qty }}</td>
                        <td> {{ businessState?.currency }}{{ item.price }}</td>
                      </tr>
                    </tbody>
                  </v-table>
                </v-window-item>
                <div class="text-center service_btn blue-font font-weight-bold font-medium edit-service edit-working"
                  @click="visible = !visible">
                  <v-icon color="#002478">mdi-plus-circle-outline</v-icon> Add new services
                </div>

                <v-window-item value="two">
                  <v-table class="history-table">
                    <tbody>
                      <tr v-for="item in membershipById?.membership_history" :key="item.name">
                        <td class=" capitalize-first">{{ item?.service_name }}</td>
                        <td>{{ formatDateTime(item?.date) }}</td>
                        <td>{{ item?.discription }}</td>
                      </tr>
                    </tbody>
                  </v-table>
                </v-window-item>
              </v-window>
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
          <p />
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
          <v-btn color="#002478" class="select-service-btn">
            <p>Add</p>
          </v-btn>
        </div>
      </v-card>
    </div>
  </div>
  <div class="side-bar-container select-appointment-sidebar" v-if="trimsCondition">
    <v-card>
      <div class="sidebar-header">
        <v-icon icon="mdi-close" size="24" color="#566A7F" @click="trimsCondition = false" />
        <p class="card-title-text">Membership Terms & Conditions</p>
        <p />
      </div>

      <div class="sidebar-card-content" v-for="item in membershipById?.membership_detail">
        <div class="sidebar-card-main">
          <p>{{ item?.terms_and_condition }}</p>
        </div>
      </div>
    </v-card>
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import NewHeader from "../../../../components/setting/newHeader.vue";
import EmptyPage from "~/components/reusable/emptyPage.vue";
import moment from 'moment';
import { isMobileFun } from "@/utils/isMobile";

useHead({ title: "Settings/Membership/Purchase Membership" });

const { getPurchaseMembership } = useMembership();
const isMobile = isMobileFun();

const businessState = ref('');
const searchTerm = ref("");
const trimsCondition = ref(false);
const activeValue = ref(null);
const membershipById = ref(null);
const currentDate = ref(moment(new Date()).format('YYYY-MM-DD'));
const purchaseMemberShip = ref(null);
const allPurchaseMemberShip = ref(null);
const memberShipLoading = ref(false);
const currentView = ref("purchased-memberships");
const tab = ref(null);
const visible = ref(false);
const favorites = ref([]);
const services = ["knotless Box Braids", "Micro braids", "Bohemian Box Braids"];

const sidePopUpHandler = () => trimsCondition.value = true;
const clickable = () => visible.value = false;
const formatDateTime = (expiryDAte) => moment(expiryDAte).format('D MMMM YYYY');

const currentViewUpdate = () => {
  if (currentView.value == "purchased-memberships-details") {
    currentView.value = "purchased-memberships";
  } else {
    currentView.value = "purchased-memberships-details";
  }
}

const getActiveValue = (item) => {
  activeValue.value = item.id
  membershipById.value = purchaseMemberShip.value.find((card) => card.id === item.id);
}

onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  memberShipLoading.value = true
  const { data } = await getPurchaseMembership();
  purchaseMemberShip.value = data
  allPurchaseMemberShip.value = data
  const singleCardId = data[0]?.id
  membershipById.value = data[0];
  activeValue.value = singleCardId
  memberShipLoading.value = false
});

watch(
  () => searchTerm.value,
  () => {
    if (searchTerm.value.length > 0) {
      let keyword = searchTerm.value.trim().toLowerCase();
      const filteredStaff = allPurchaseMemberShip.value.filter(({ name, membership_detail }) =>
        name.toLowerCase().startsWith(keyword)
        || membership_detail[0].card_holder.toLowerCase().trim().startsWith(keyword)
      );
      if (filteredStaff.length) {
        purchaseMemberShip.value = filteredStaff
      } else {
        purchaseMemberShip.value = [];
      }
    } else {
      purchaseMemberShip.value = allPurchaseMemberShip.value
    }
  }
);
</script>

<style scoped src="../../../client/client.css" />
<style scoped src="../../package/manage-package/manage-package.css" />
<style scoped src="../../package/purchase-package/purchase-package.css" />
<style scoped src="./purchase-membership.css" />
<style scoped src="../manage-membership/manage-membership.css" />
<style scoped src="../../../staff/staff.css" />
<style scoped src="../../location/location.css" />
<style scoped src="../../resource/resource.css" />
<style scoped src="../../add-ons/add-ons.css" />
<style scoped>
.v-slide-group__content {
  justify-content: center;
}

.client-list-container {
  height: calc(100vh - 18rem);
}

:deep(.manage-table tbody tr td:first-child) {
  font-size: var(--font-size-small) !important;
  font-weight: var(--font-weight-normal) !important;
}

:deep(.manage-table tbody tr td:nth-child(2)) {
  font-size: var(--font-size-small) !important;
  font-weight: var(--font-weight-normal) !important;
}

:deep(.manage-table tbody tr td:nth-child(3)) {
  font-size: var(--font-size-medium) !important;
  font-weight: var(--font-weight-bold) !important;
  color: var(--primary-color) !important;
}

:deep(.v-card-item + .v-card-text) {
  padding-top: 1rem !important;
}

:deep(.history-table tbody tr td:first-child) {
  font-size: var(--font-size-medium) !important;
  font-weight: var(--font-weight-medium) !important;
  color: var(--primary-color) !important;
}

:deep(.history-table tbody tr td:nth-child(2)) {
  font-size: var(--font-size-small) !important;
}

:deep(.history-table tbody tr td:nth-child(3)) {
  font-size: var(--font-size-small) !important;
  font-weight: var(--font-weight-bold) !important;
}

.history-table tr td:last-child {
  color: var(--green);
}

.service_btn {
  bottom: 3rem !important;
  padding: 0.8rem !important;
  border-radius: 0.6rem;
  cursor: pointer;
}

.top {
  text-align: center;
  margin: 0 auto;
}

.client-list-item {
  padding: 0.3rem 0.6rem 0.3rem 0 !important;
}

.client-list {
  padding-right: 0 !important;
}

.holder-name {
  color: var(--black-text-color) !important;
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-normal);
}

.card-title-text-purchase {
  display: block;
}

.No-Discount {
  margin-left: 0%;
  margin-top: 20%;
  padding: 0 12rem;
}

:deep(.v-table__wrapper) {
  height: 400px;
  overflow-y: scroll;
}

@media (max-width: 950px) {
  :deep(.v-card-item + .v-card-text) {
    padding: 0 1rem !important;
  }

  .holder-name {
    color: var(--black-text-color) !important;
    font-size: 0.9rem;
  }

  :deep(.v-table .v-table__wrapper > table > thead > tr > th) {
    font-size: var(--font-size-small);
    padding: 0 0.5rem !important;
  }

  :deep(.v-table__wrapper) {
    height: calc(50vh - 10rem);
    overflow-y: scroll;
    padding-bottom: 5rem
  }

  :deep(.v-card-text) {
    padding: 0 !important;
  }

  .search-container {
    margin-left: 1rem !important;
    margin-right: 1rem !important;
  }

  .client-list-container {
    height: calc(100vh - 9rem) !important;
  }

  .package-detail div {
    margin-bottom: 1rem;
  }

  :deep(.manage-table) {
    margin-bottom: 1rem
  }
}
</style>
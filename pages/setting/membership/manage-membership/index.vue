<template>
  <div class="loader-container" v-if="!memberships && !memberships.length">
    <v-progress-circular color="#002478" indeterminate />
  </div>
  <div class="main" v-else>
    <Header fromPage="Setting" title="Membership" subtitle="Manage Memberships" toPage="/setting"
      centerPage="/setting/membership" :crossIcon="false" :headerBtnContain="false" :notificationUser="true" />
    <div class="card-container">
      <v-card class="card-left rounded" v-if="isMobile ? (currentView === 'manage-memberships' ? true : false) : true">
        <MobileHeader :title="headerText" :toPage="toPage" :count="memberships.length" />
        <template v-slot:title>
          <div class="card-title-text title">
            Manage Memberships
            <div class="-round-indicator">
              <span class="-round-indicator-text">
                {{ memberships.length }}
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
            <div v-if="memberShipLoading" class="ph-1 pv-1">
              <div v-for="item in Array.from({ length: 12 }, (_, index) => ({ id: index }))" class="skeleton skeleton-text skeleton-text__body" />
            </div>

            <v-list-item @click="currentViewUpdate()"
              :class="item?.id === activeValue && !isMobile && 'left-list-selected'" class="client-list-item" v-ripple
              v-for="(item, index) in filteredMemberships.length
                ? filteredMemberships
                : memberships" :key="item.id">
              <div class="client-list divider" @click=" getMembershipDetailHandler(index, item)">
                <div class="image">
                  <img src="../../../../assets/images/setting-icons/membership.png" alt="" width="26" />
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
            <v-list-item v-if="memberships.length === 0">
              <h3 v-if="!memberShipLoading" class="client-name text-center">
                No Data Found
              </h3>
            </v-list-item>
          </div>
          <NuxtLink to="/setting/membership/add-membership" v-if="isPermissionGrantHandler('add_membership')">
            <v-btn class="fab-icon" color="#002478" icon="mdi-plus" />
          </NuxtLink>
        </div>
      </v-card>
      <v-card class="card-right rounded"
        :class="isMobile ? (currentView === 'manage-memberships-details' ? 'active' : '') : true">
        <MobileHeader :stateBack="true" v-on:update-child="currentViewUpdate" blank_end=" " title="Membership Details" />

        <div v-if="memberShipLoading" class="ph-1 pv-1">
          <div v-for="item in Array.from({ length: 12 }, (_, index) => ({ id: index }))" class="skeleton skeleton-text skeleton-text__body"></div>
        </div>
        <div :class="memberShipLoading && 'loading-none'" class="No-Discount" v-if="memberships?.length === 0">
          <EmptyPage image="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/crown-2.png"
            text="No Membership Created Yet!" subText="Create customized Memberships for your clients. You'll be able to add the Membership they select to their purchase at Checkout and redeem it for eligible services going forward.A membership card contains unlimited use of services or bookings within a specified time frame." />
        </div>
        <div v-if="memberships?.length !== 0">
          <div class="top d-flex justify-center">
            <div />
            <div class="card-title-text" style="padding-left: 2rem">
              <div class="capitalize-first">{{ membership?.name }}</div>
            </div>
            <div>
              <NuxtLink :to="editMembershipUrl" v-if="isPermissionGrantHandler('edit_membership')">
                <v-btn class="client-edit">
                  <v-icon icon="mdi-pencil" size="22" color="#002478" />
                </v-btn>
              </NuxtLink>
            </div>
          </div>
          <div class="package-member position-relative">
            <div class="package-detail">
              <div>
                <p class="number">Membership Number</p>
                <h3 class="data-">{{ membership?.id }}</h3>
              </div>
              <div>
                <p class="number">Service Discount</p>
                <h3 class="data-">{{ membership?.discount_percentage_service }}%</h3>
              </div>
              <div>
                <p class="number">Price</p>
                <h3 class="data-"> {{ businessState?.currency }}{{ membership?.price }}/Month</h3>
              </div>
              <div>
                <p class="number">Balance</p>
                <h3 class="data-">10/10</h3>
              </div>
              <div v-if="membership">
                <p class="number">Expiration</p>
                <h3 class="data-">
                  {{ serviceExpireTimeItems.find(({ value }) => value === +membership.service_expiration_time)?.title }}
                </h3>
              </div>
              <div>
                <p class="number">Tax Rate</p>
                <h3 class="data-">
                  {{ +membership?.charce_service_tax === 1 ? "Charge service tax" : "No service tax" }}
                </h3>
              </div>
              <img src="~/assets/images/crown.png" alt="" class="box-icon" />
            </div>
            <div>
              <button @click="sidePopUpHandler" class="condition-text">Terms & Condition</button>
            </div>
          </div>

          <div class="service ">
            <v-tabs v-model="tab">
              <v-tab value="one" style="color: var(--primary-color) !important;">Valid Services
                <div class="-round-indicator">
                  <span class="-round-indicator-text">
                    {{ membership?.groups.length }}
                  </span>
                </div>
              </v-tab>
            </v-tabs>
            <v-table class="manage-table scrollable-services ">
              <thead>
                <tr>
                  <th class="text-left">Service Group</th>
                  <th class="text-left">Remaining</th>
                  <th class="text-left">Group Price</th>
                </tr>
              </thead>
              <tbody class="scrollable-services">
                <tr v-for="mem in membership?.groups" :key="mem.id">
                  <td>
                    <div v-for="(service, index) in mem.group_services" :key="service.id" class="service_name">
                      <span v-if="index === 0">{{ service.name }}</span>
                      <span v-else>Or {{ service.name }}</span>
                    </div>
                  </td>
                  <td>{{ mem.qty }}</td>
                  <td> {{ businessState?.currency }}{{ mem.price }}</td>
                </tr>
              </tbody>
            </v-table>
          </div>
        </div>
      </v-card>
    </div>

    <div class="side-bar-container select-appointment-sidebar" v-if="trimsCondition">
      <v-card>
        <div class="sidebar-header">
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="trimsCondition = false"></v-icon>
          <p class="card-title-text">Membership Terms & Conditions</p>
          <p />
        </div>

        <div class="sidebar-card-content">
          <div class="sidebar-card-main">
            <p v-html="membership?.terms_and_condition"></p>
          </div>
        </div>
      </v-card>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import NewHeader from "../../../../components/setting/newHeader.vue";
import EmptyPage from "~/components/reusable/emptyPage.vue";
import Header from "@/components/reusable/header.vue";
import { isMobileFun } from "@/utils/isMobile";

useHead({ title: "Settings/Membership/Manage Membership" });

const isMobile = isMobileFun();
const { getMembershipList } = useMembership();
const businessState = ref('')
const memberships = ref([]);
const allMemberships = ref([]);
const membership = ref(null);
const membershipIndex = ref(0);
const searchTerm = ref("");
const filteredMemberships = ref("");
const trimsCondition = ref(false)
const activeValue = ref(1)
const currentView = ref("manage-memberships");
const headerText = ref('Manage Membership');
const toPage = ref('/setting/membership');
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

const editMembershipUrl = computed(() => `/setting/membership/edit-membership/${membershipIndex.value}`);

const sidePopUpHandler = () => trimsCondition.value = true;

const getMembershipDetailHandler = (index, item) => {
  activeValue.value = item.id
  membership.value = memberships.value[index];
  membershipIndex.value = index;
};

const currentViewUpdate = () => {
  if (isMobile) {
    // For mobile view, switch between details and list within the same view
    if (currentView.value === "manage-memberships-details") {
      currentView.value = "manage-memberships";
      headerText.value = 'Manage Membership';
      toPage.value = '/setting/membership'; // Ensure redirection is local to membership, not settings
    } else {
      currentView.value = "manage-memberships-details";
      headerText.value = 'Membership Details';
    }
  } else {
    // For desktop view, proceed with regular redirection
    currentView.value = currentView.value === "manage-memberships-details" ? "manage-memberships" : "manage-memberships-details";
    headerText.value = currentView.value === "manage-memberships" ? 'Manage Membership' : 'Membership Details';
  }
};

watch(
  () => searchTerm.value,
  async () => {
    if (searchTerm.value.length >= 0) {
      const keyword = searchTerm.value.toLowerCase();
      filteredMemberships.value = allMemberships.value.filter(({ name }) =>
        name.toLowerCase().includes(keyword)
      );
      if (filteredMemberships.value.length) {
        memberships.value = filteredMemberships.value;
        membership.value = filteredMemberships.value[0];
      }
      else{
        filteredMemberships.value = [];
        memberships.value = [];
      }
    } else {
      filteredMemberships.value = allMemberships.value;
      memberships.value = allMemberships.value;
      membership.value = addonsList.value[0];
    }
  }
);

const memberShipLoading = ref(false)
onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  memberShipLoading.value = true
  const { data } = await getMembershipList();
  memberships.value = data;
  allMemberships.value = data;
  membership.value = data[0];
  memberShipLoading.value = false
});
</script>

<style scoped src="../../../client/client.css" />
<style scoped src="../../package/manage-package/manage-package.css" />
<style scoped src="./manage-membership.css" />
<style scoped src="../../location/location.css" />
<style scoped src="../../resource/resource.css" />
<style scoped src="../../add-ons/add-ons.css" />
<style scoped>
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
  font-size: var(--font-size-medium) !important;
  font-weight: var(--font-weight-bold) !important;
  text-transform: capitalize !important;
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

.client-list-item {
  padding: 0.3rem 0.6rem 0.3rem 0 !important;
}

.client-list {
  padding-right: 0 !important;
}

@media (max-width: 950px) {
  :deep(.manage-table tbody tr td:nth-child(3)) {
    font-size: var(--font-size-small) !important;
  }

  :deep(.v-table .v-table__wrapper > table > thead > tr > th) {
    font-size: var(--font-size-small);
    padding: 0rem 0.8rem !important;
  }

  .scrollable-services {
    max-height: 200px;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  :deep(.manage-table tbody tr td) {
    padding: 0.5rem;
  }

  .client-list-container {
    height: calc(100vh - 12rem) !important;
  }
}
</style>
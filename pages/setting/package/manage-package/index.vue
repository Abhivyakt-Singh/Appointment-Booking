<template>
  <div class="loader-container" v-if="!packages && !packages.length">
    <v-progress-circular color="#002478" indeterminate v-if="!noPackageFound" />
    <p v-else>No Packege Found!</p>
  </div>
  <div class="main" v-else>
    <Header fromPage="Setting" title="Package" subtitle="Manage Package" toPage="/setting" centerPage="/setting/package"
      :crossIcon="false" :headerBtnContain="false" :notificationUser="true" />
    <div class="card-container">
      <v-card class="card-left rounded" v-if="isMobile ? (currentView === 'manage-package' ? true : false) : true">
        <MobileHeader title=" Manage Packages" toPage="/setting/package" :count="packages.length" />
        <template v-slot:title>
          <div class="card-title-text title">
            Manage Packages
            <div class="-round-indicator">
              <span class="-round-indicator-text">
                {{ packages.length }}
              </span>
            </div>
          </div>
        </template>
        <v-card-text class="searchBox">
          <div class="search-container">
            <input placeholder="Search" type="search" v-model="searchTerm" />
            <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
          </div>
        </v-card-text>
        <div v-if="loading" class="ph-1 pv-1">
          <div v-for="item in Array.from({ length: 12 }, (_, index) => ({ id: index }))"
            class="skeleton skeleton-text skeleton-text__body" />
        </div>
        <div class="left-card-container">
          <div class="client-list-container">
            <v-list-item @click="currentViewUpdate()" class="client-list-item"
              :class="item?.id === activeValue && !isMobile && 'left-list-selected'" v-ripple
              v-for="(item, index) in packages" :key="item.id">
              <div class="client-list divider" @click="getPackageDetailHandler(index, item)">
                <div class="image">
                  <img src="../../../../assets/images/setting-icons/package.png" alt="" width="26" />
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
            <v-list-item v-ripple v-if="packages.length === 0">
              <h3 v-if="!loading" class="client-name text-center">
                No Data Found
              </h3>
            </v-list-item>
          </div>
          <NuxtLink to="/setting/package/add-package" v-if="isPermissionGrantHandler('add_package')">
            <v-btn class="fab-icon" color="#002478"><v-icon>mdi-plus</v-icon></v-btn>
          </NuxtLink>
        </div>
      </v-card>
      <v-card class="card-right rounded"
        :class="isMobile ? (currentView === 'manage-package-details' ? 'active' : '') : true">
        <div v-if="loading" class="ph-1 pv-1">
          <div v-for="item in Array.from({ length: 15 }, (_, index) => ({ id: index }))"
            class="skeleton skeleton-text skeleton-text__body" />
        </div>
        <MobileHeader :stateBack="true" v-on:update-child="currentViewUpdate" blank_end=" "
          :title="packageData?.name" />
        <div class="No-Discount" v-if="packages?.length === 0">
          <EmptyPage image="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/box-add.png"
            text="No Packages Created Yet!"
            subText="Create customized Packages for your clients. You'll be able to add the Package they select to their purchase at Checkout and redeem it for eligible services going forward.and then redeem them later during a visit." />
        </div>
        <div v-if="packages?.length !== 0">
          <div class="top d-flex justify-center">
            <div />
            <div class="card-title-text capitalize-first m-none">{{ packageData?.name }}</div>

            <NuxtLink :to="editPackageUrl" v-if="isPermissionGrantHandler('edit_package')">
              <v-btn class="client-edit">
                <v-icon icon="mdi-pencil" size="22" color="#002478" />
              </v-btn>
            </NuxtLink>
          </div>
          <div class="package-detail position-relative">
            <div>
              <p class="number">Package Number</p>
              <h3 class="data-">{{ packageData?.id }}</h3>
            </div>
            <div>
              <p class="number">Price</p>
              <h3 class="data-">
                {{ businessState?.currency }}{{ packageData?.price }}
              </h3>
            </div>
            <div>
              <p class="number">Balance</p>
              <h3 class="data-">10/10</h3>
            </div>
            <div class="number">
              <p>Tax Rate</p>
              <h3 class="data-">
                {{ packageData?.tax === 1 ? "Charge service tax" : "No service tax" }}
              </h3>
            </div>
            <div>
              <p class="number">Expiration</p>
              <h3 class="data-">
                {{ serviceExpireTimeItems.find(({ value }) => packageData && value ===
                  packageData.service_expiration)?.title
                }}
              </h3>
            </div>
            <img src="~/assets/images/shippingbox.png" alt="" class="box-icon" />
          </div>
          <div class="service">
            <v-card class="card-tabs">
              <v-tabs v-model="tab">
                <v-tab value="one">Valid Services
                  <div class="-round-indicator">
                    <span class="-round-indicator-text">
                      {{ packageData?.groups.length }}
                    </span>
                  </div>
                </v-tab>
              </v-tabs>
              <v-table class="manage-table">
                <thead>
                  <tr>
                    <th class="text-left">Service Group</th>
                    <th class="text-left">Quantity</th>
                    <th class="text-left">Group Price</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="pack in packageData?.groups" :key="pack.id">
                    <td>
                      <span v-for="service in pack.group_services" :key="service.id"
                        class="service_name capitalize-first">
                        {{ service.name }}
                      </span>
                    </td>
                    <td>{{ pack.qty }}</td>
                    <td>{{ businessState?.currency }}{{ pack.price }}</td>
                  </tr>
                </tbody>
              </v-table>
            </v-card>
          </div>
        </div>
      </v-card>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import EmptyPage from '~/components/reusable/emptyPage.vue';
import Header from "@/components/reusable/header.vue";
import { isMobileFun } from "@/utils/isMobile";

useHead({ title: "Settings/Package/Manage Package" });

const { getPackageList } = usePackage();
const isMobile = isMobileFun();

const businessState = ref('');
const searchTerm = ref("");
const allPackages = ref([]);
const packages = ref([]);
const packageData = ref(null);
const packageIndex = ref(0);
const noPackageFound = ref(false);
const loading = ref(false);
const currentView = ref("manage-package");
const activeValue = ref(1);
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

const editPackageUrl = computed(() => `/setting/package/edit-package/${packageIndex.value}`);

const getPackageDetailHandler = (index, item) => {
  activeValue.value = item.id
  packageData.value = packages.value[index];
  packageIndex.value = index;
};

const currentViewUpdate = () => {
  if (currentView.value == "manage-package-details") {
    currentView.value = "manage-package";
  } else {
    currentView.value = "manage-package-details";
  }
}

watch(
  () => searchTerm.value,
  () => {
    if (searchTerm.value.length > 0) {
      let keyword = searchTerm.value.toLowerCase();
      packages.value = allPackages.value.filter(
        ({ name }) =>
          name.toLowerCase().includes(keyword)
      );
    } else {
      packages.value = allPackages.value;
    }
  }
);

onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  loading.value = true
  const { data } = await getPackageList();
  allPackages.value = data;
  packages.value = data;
  packageData.value = data[0];

  setTimeout(() => {
    if (!packages.value.length && !packageData.value) {
      noPackageFound.value = !noPackageFound.value;
    }
  }, 5000);
  loading.value = false
});
</script>

<style scoped src="../../../client/client.css" />
<style scoped src="./manage-package.css" />
<style scoped src="../../add-ons/add-ons.css" />
<style scoped src="../../../setting/resource/resource.css" />
<style scoped src="../../../setting/location/location.css" />
<style scoped src="../../../staff/staff.css" />
<style scoped>
.v-slide-group__content {
  justify-content: center;
}

.loading-none {
  display: none;
}


.service_name {
  display: flex;
  flex-direction: column;
}

.No-Discount {
  margin-left: 0%;
  margin-top: 20%;
  padding: 0 12rem;
}

:deep(.v-card-item + .v-card-text) {
  padding-top: 1rem !important;
}

.divider {
  border-bottom: none !important;
}

.client-list-item {
  padding: 0.3rem 0.6rem 0.3rem 0 !important;
}

:deep(.v-tab__slider) {
  opacity: 1 !important;
  color: #002478 !important;
}

:deep(.v-btn__content) {
  color: #002478 !important;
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

@media (max-width: 950px) {
  .top {
    display: block !important;
  }

  .m-none {
    display: none;
  }

  .card-container {
    margin-top: 0 !important;
  }

  .top {
    padding: 3rem !important;
  }

  .searchBox {
    margin-top: 4.5rem;
  }
}
</style>
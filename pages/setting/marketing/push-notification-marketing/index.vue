<template>
  <div class="main">
    <StatisticsSidebar :items="selectedItem" :showReviewSidebar="showReviewSidebar"
      @close-sidebar="handleCloseSidebar" />
    <AppointmentConfirm :item="selectedItem" :isVisible="trimsCondition" @close="trimsCondition = false" />
    <Header fromPage="Setting" title="Marketing" subtitle="Push notification marketing" toPage="/setting"
      centerPage="/setting/marketing" :crossIcon="false" :headerBtnContain="false" :notificationUser="true" />
    <MobileHeader title="Push notification" fromPage="/setting/marketing" blank=" " />
    <div>
      <div class="appointment form-card">
        <v-card class="table-card">
          <v-data-table :headers="headers" :items="items" :search="search" fixed-header :items-per-page="itemsPerPage"
            @update:options="pushNotify">
            <template v-slot:item.id="{ item }">
              <div>
                <p class="date__">{{ moment(item.columns.id).format('D MMMM YYYY') }} {{ item.columns.id.slice(11, 19) }}</p>
              </div>
            </template>
            <template v-slot:item.Message="{ item }">
              <div>
                <p>{{ item.columns.Message }}</p>
              </div>
            </template>
            <template v-slot:item.Customers="{ item }">
              <div class="d-flex ai">
                <div class="image-text-container">
                  <div class="multiple-img-div">
                    <div class="multiple-img">
                      <div class="multiple-img-design">
                        <p>+{{ item.columns.Customers.length - 1 }}</p>
                      </div>
                      <img src="~/assets/images/app-img.png" class="rounded-circle mr-3" width="30" />
                    </div>
                  </div>
                </div>
                <div class="staff-f-margin" v-if="item.columns.Customers.length > 0">
                  <p class="nowrap capitalize-first">{{ item.columns.Customers[0].customer?.name }}</p>
                  <div class="rating" />
                </div>
              </div>
            </template>
            <template v-slot:item.Status="{ item }">
              <div class="">
                <p class="sentText">{{ item.columns.Status }}</p>
              </div>
            </template>
            <template v-slot:item.Statistics="{ item }" v-if="isPermissionGrantHandler('view_push_marketing')">
              <div class=" view-details" @click="handleCurrentViewClick(item)">
                <div v-html="IEye2" />
                <p class="viewText">View</p>
              </div>
            </template>
            <template v-slot:no-data>
              <div class="no-data-container">
                <h3>No notification is available</h3>
              </div>
            </template>
          </v-data-table>
          <NuxtLink v-if="isPermissionGrantHandler('add_push_marketing')" to="/setting/marketing/add-message">
            <v-btn class="fab-icon" color="#002478" icon="mdi-plus"></v-btn>
          </NuxtLink>
        </v-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import { VDataTable } from "vuetify/labs/VDataTable";
import StatisticsSidebar from "@/components/marketing/statisticsSidebar.vue";
import AppointmentConfirm from "@/components/marketing/appointmtConfirm.vue";
import moment from "moment";
import { IEye2 } from "~/assets/svg/svgs";
const { getPushNotification } = usePushNotification();

useHead({ title: "Setting/Marketing/Push notification marketing" });

const showReviewSidebar = ref(false);
const page = ref(1);
const itemsPerPage = ref(10);
const totalItems = ref(0);
const trimsCondition = ref(false);
const items = ref([]);
const selectedItem = ref(null);

const handleCurrentViewClick = (item) => {
  selectedItem.value = item.columns.Customers;
  showReviewSidebar.value = !showReviewSidebar.value;
};

const handleCloseSidebar = () => {
  showReviewSidebar.value = false;
  selectedItem.value = [];
};

const headers = [
  { align: "start", key: "id", sortable: true, title: "Delivery Date" },
  { key: "Message", title: " Message Title" },
  { key: "Customers", title: "Customers" },
  { key: "Status", title: "Status" },
  { key: "Statistics", title: "Statistics" },
];

watch(page, () => {
  pushNotify({ page: page.value })
});

const pushNotify = async (page) => {
  items.value = [];
  const { data } = await getPushNotification({ page: page.page });
  totalItems.value = data.total;
  data.data.forEach(e => {
    items.value.push({
      id: e.delivery_date,
      Message: e.title,
      Customers: e.customer_status,
      Status: e.status,
      statistics: 'view',
      actions: '',
    });
  });
}

onBeforeMount(async () => {
  pushNotify({ page: 1 });
});
</script>

<style scoped>
:deep(.v-table__wrapper) {
  height: 85vh !important;
}

.form-card {
  height: 87vh;
}

:deep(.loader-container) {
  margin-top: -9rem;
}

:deep(.v-data-table-header__content span) {
  font-size: 1.4rem !important;
}

.no-data-container h3 {
  font-size: 1.6rem;
}

.client-image {
  height: 3rem;
  width: 3rem;
  border-radius: 100%;
}

.sale-btn-box__ {
  position: fixed;
  right: 8rem;
}

.client-name-fname-con {
  width: 3rem;
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4rem;
  border: .1rem solid black;
}

.client-name-fname-con h4 {
  font-size: 2.2rem;
}

.v-data-table {
  border-top: 1px solid transparent !important;
}

.view-details {
  display: flex;
  align-items: center;
  column-gap: 0.5rem;
  cursor: pointer;
}

.svg-img {
  margin-left: 2rem;
}

.viewText {
  text-decoration: underline;
  color: var(--link-text-color);
}

.sentText {
  color: var(--green);
  font-weight: bold;
  margin-left: 1rem;
}

.multiple-img-div {
  position: relative;
}

.view-detailsIcon {
  margin-left: 1rem;
}

.multiple-img {
  display: flex;
  align-items: center;
}

.multiple-img img {
  height: 3.2rem !important;
  width: 3.2rem !important;
  border: 3px solid rgb(221, 221, 221);
  margin-left: 2rem;
}

.multiple-img-p {
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 18px;
  font-weight: 600;
  height: 3rem !important;
  width: 3rem !important;
  border: 3px solid rgb(221, 221, 221);
  border-radius: 100%;
  background-color: #ffff;
}

.customer-img img {
  height: 3rem !important;
  width: 3rem !important;
  border: 3px solid rgb(221, 221, 221);
  margin-left: 1rem;
}

.customer-img p {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 18px;
  font-weight: 600;
  height: 3rem !important;
  width: 3rem !important;
  border: 3px solid rgb(221, 221, 221);
}


.multiple-img-design {
  position: absolute;
  height: 3.2rem;
  width: 3.2rem;
  background-color: #002478;
  left: 0;
  border-radius: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #ffff;
  font-size: 12px;
  border: 3px solid rgb(221, 221, 221);
}

.date__ {
  margin-left: 1rem;
}

:deep(.v-table__wrapper) {
  height: calc(100vh - 13rem);
  overflow-y: scroll !important;
  padding-bottom: 4rem;
}

:deep(.v-data-table-footer) {
  position: absolute;
  width: 100%;
  bottom: 0rem;
  border-bottom-right-radius: 0 !important;
  border-bottom-left-radius: 0 !important;
  background-color: var(--card-background-color);
} 

:deep(.table-card .v-data-table-footer__items-per-page .v-field__outline__start) {
  border: none !important;
}

:deep(.table-card .v-data-table-footer__items-per-page .v-field__outline__end) {
  border: none !important;
}

@media (max-width: 950px) {
  :deep(.loader-container) {
    margin-top: -3rem;
  }

  :deep(.v-data-table-footer) {
    position: sticky;
    width: 100%;
    bottom: 4.7rem;
    border-bottom-right-radius: 0 !important;
    border-bottom-left-radius: 0 !important;
    background-color: var(--card-background-color);
    padding: 0.5rem 0;
  }

  :deep(.v-table__wrapper) {
    height: calc(100vh - 15rem);
    overflow-y: scroll !important;
    padding-bottom: 4rem;
  }

  .sale-btn-box__ {
    right: 1rem;
  }

  .v-data-table {
    margin-top: 1rem !important;
  }
}
</style>
<style scoped src="../../../client/client.css" />
<style scoped src="../../../new-appointment.css" />
<style scoped src="../../../appointment/appointment.css" />
<style scoped src="../../../quick-sale/quick-sale.css" />
<style scoped src="../../marketing/marketing.css" />
<style scoped src="../../resource/resource.css" />
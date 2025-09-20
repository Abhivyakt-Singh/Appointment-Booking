<template>
  <div class="main using-flex ">
    <ReviewSideBar :showReviewSidebar="showReviewSidebar" :feedBackDataById="feedBackDataById"
      @close-sidebar="handleCloseSidebar" />
    <MobileHeader title="Customer Review" fromPage="/setting" blank=" " />
    <Header fromPage="Setting" title="Review" toPage="/setting" centerPage="/setting/review"
      :isSubmitting="isSubmitting" :crossIcon="false" :headerBtnContain="false" :notificationUser="true" />
    <div class="appointment-box">
      <div class="appointment">
        <h3 class="card-title-text pt-4 pl-4 mb-4 none">Reviews</h3>
        <v-card class="table-card">
          <v-card-title>
            <v-text-field v-model="search" append-icon="mdi-magnify" label="Search" single-line hide-details />
            <div class="setting__btn">
              <NuxtLink to="/setting/review/settings">
                <div class="setting-btn" v-html="IGear2" />
              </NuxtLink>
            </div>
          </v-card-title>
          <v-data-table v-if="isPermissionGrantHandler('view_review')" :headers="headers"
            :items="feedBackData?.feedback" :search="search" fixed-header>
            <template v-slot:item.staff="{ item }">
              <div v-if="item.columns.staff && item.columns.staff.length === 1">
                <div class="d-flex pdL-1 cl-g">
                  <div class="image-text-container customer-img">
                    <p v-if="!item.columns.staff[0].image" class="rounded-circle  capitalize-first" width="30">{{
                      item.columns.staff[0].name.charAt(0) }}</p>
                    <img v-if="item.columns.staff[0].image" :src="item.columns.staff[0].image" class="rounded-circle "
                      width="30" />
                  </div>
                  <div class="">
                    <p class="nowrap capitalize-first">{{ item.columns.staff[0].name }}</p>
                  </div>
                </div>
              </div>
              <div v-if="item.columns.staff && item.columns.staff.length > 1">
                <div class="d-flex cl-g">
                  <div class="image-text-container">
                    <div class="multiple-img-div">
                      <div class="multiple-img">
                        <p v-if="!item.columns.staff[0].image && item.columns.staff.length > 1"
                          class="rounded-circle mr-3 capitalize-first multiple-img-p" width="30">
                          {{ item.columns.staff[0].name.charAt(0) }}
                        </p>
                        <img v-if="item.columns.staff[0].image && item.columns.staff.length > 1"
                          :src="item.columns.staff[0].image" class="rounded-circle mr-3" width="30" />
                        <div class="multiple-img-design">
                          <p>+{{ subtractOneFromLength(item.columns.staff) }}</p>
                        </div>
                      </div>
                    </div>

                  </div>
                  <div class="staff-f-margin">
                    <p class="nowrap capitalize-first">{{ item.columns.staff[0].name }} +</p>
                  </div>
                </div>
              </div>
            </template>
            <template v-slot:item?.staff_review="{ item }">
              <div>
                <div class="rating">
                  <span v-for="star in Array(item.columns.staff[0].staff_rating).fill('')" :key="star"
                    class="filled-star star">★</span>
                  <span v-for="star in Array(5 - item.columns.staff[0].staff_rating).fill('')" :key="star"
                    class="star">☆</span>
                </div>
                <div class="">
                  {{ item.columns.staff[0].staff_review }}
                </div>
              </div>
            </template>

            <template v-slot:item.appointment_id="{ item }">
              <div class="cursor-pointer quick-id">{{ item.columns.appointment_id }}</div>
            </template>
            <template v-slot:item.customer_name="{ item }">
              <div class="image-text-container customer-img">
                <p v-if="!item.columns.image" :src="item.columns.image" class="rounded-circle mr-3 capitalize-first"
                  width="30"> {{ item.columns.customer_name.charAt(0) }}</p>
                <img v-if="item.columns.image" :src="item.columns.image" class="rounded-circle mr-3" width="30" />
                <span>{{ item.columns.customer_name }}</span>
              </div>
            </template>
            <template v-slot:item.Platform="{ item }">
              <div class="text-center">
                <img :src="item.columns.platformIcon" class="rounded mr-3" width="30" />
              </div>
            </template>
            <template v-slot:item.logo="{ item }">
              <div class="social-img" v-if="!item.columns.logo"> <img
                  src="../../../assets/images/sidebar/salonz-logo.svg" alt="" /> </div>
              <div class="social-img" v-if="item.columns.logo"> <img :src="item.columns.logo" alt="" />
              </div>
            </template>
            <template v-slot:item.review="{ item }">
              <div v-if="item.columns.review">
                {{ item.columns.review }}
              </div>
              <div v-if="item.columns.improvement_area">
                {{ item.columns.improvement_area }}
              </div>
              <div v-if="!item.columns.improvement_area && !item.columns.review">
                Social Review
              </div>
            </template>
            <template v-slot:item.PlatformImg="{ item }">
              <div class=" view-details" @click="handleCurrentViewClick(item.columns.appointment_id)">
                <p>View Detail</p>
                <div v-html="IEye2" />
              </div>
            </template>

            <template v-slot:item.added_time="{ item }">
              <p class="nowrap" v-html="formatDate(item.columns.added_time)"></p>
            </template>
            <template v-slot:item.rating="{ item }">
              <div class="rating">
                <span v-for="star in Array(item.columns.rating).fill('')" :key="star" class="filled-star star">★</span>
                <span v-for="star in Array(5 - item.columns.rating).fill('')" :key="star" class="star">☆</span>
              </div>
            </template>
          </v-data-table>
        </v-card>
      </div>
    </div>
    <!------------------------Filter Sidebar---------------------------------------->
    <div class="side-bar-container filter-sidebar" v-if="showFilterSidebar">
      <v-card>
        <div class="sidebar-header">
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="showFilterSidebar = false"></v-icon>
          <p class="card-title-text">Filters</p>
          <p />
        </div>
        <div class="sidebar-card-content filter-card-content">
          <div class="sidebar-card-main mt-8">
            <v-select density="comfortable" :items="['1', '2']" class="details-input mb-8 mt-2" color="#002478"
              model-value="" label="Ratings" variant="outlined"></v-select>
            <v-select density="comfortable" :items="[]" class="details-input mb-8" color="#002478" model-value=""
              label="By Date" variant="outlined"></v-select>
            <v-select density="comfortable" :items="[]" class="details-input mb-4" color="#002478" model-value=""
              label="Platform Website" variant="outlined"></v-select>
          </div>
        </div>
      </v-card>
      <div class="d-flex review-both-btn">
        <div class="cancel-btn">
          <v-btn class="select-service-btn btn-border filter-sidebar-cancel-btn red-border mr-4">
            <p>Cancel All</p>
          </v-btn>
        </div>
        <div class="apply-btn">
          <v-btn color="#002478" class="select-service-btn">
            <p>Apply</p>
          </v-btn>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import ReviewSideBar from "../../../components/review/reviewSideBar.vue";
import Header from "@/components/reusable/header.vue";
import { VDataTable } from "vuetify/labs/VDataTable";
import moment from 'moment';
import { IGear2, IEye2 } from "~/assets/svg/svgs";

useHead({ title: "Setting/Reviews" });

const { getFeedBack, getFeedbackById } = useFeedBack();

const showReviewSidebar = ref(false);
const feedBackDataById = ref(null);
const search = ref("");
const showFilterSidebar = ref(false);
const feedBackData = ref(null);
const headers = [
  { align: "start", key: "appointment_id", sortable: true, title: "Appointment Id" },
  { align: "start", key: "customer_name", sortable: true, title: "Customer Name" },
  { key: "added_time", title: "Date" },
  { key: "staff", title: "Staff" },
  { key: "staff_review", title: "Staff Reviews" },
  { key: "logo", title: "Platform" },
  { key: "rating", title: "Ratings" },
  { key: "review", title: "Business Reviews" },
  { key: "PlatformImg", title: "Action" },
  { key: "image", title: "" },
  { key: "platformIcon", title: "" },
];

const handleCurrentViewClick = async (appId) => {
  const data = await getFeedbackById(appId);
  feedBackDataById.value = data
  showReviewSidebar.value = !showReviewSidebar.value;
};

const handleCloseSidebar = () => {
  showReviewSidebar.value = false;
};

const getFeedbackHandler = async () => {
  const data = await getFeedBack();
  feedBackData.value = data
};

const formatDate = (date) => {
  return moment(date).format('D MMMM YYYY, <br/> hh:mm A');
};

const subtractOneFromLength = (staff) => {
  return staff ? Math.max(0, staff.length - 1) : 0;
};

onBeforeMount(async () => {
  await getFeedbackHandler();
});
</script>

<style scoped>
.cl-g {
  column-gap: 1rem;
}

.card-container {
  max-width: 100% !important;
}

.card-main {
  padding: 0 !important;
  max-width: 100% !important;
}

.quick-id {
  padding-left: 1rem;
}

.quick-id:hover {
  text-decoration: underline;
  color: #004cff;
}

.view-details {
  display: flex;
  column-gap: 0.5rem;
  align-items: center;
  cursor: pointer;
}

:deep(.v-btn--icon.v-btn--size-default) {
  font-size: var(--font-size-medium);
  opacity: 0.50;
}

.view-details:hover {
  color: #004cff;
}

.view-details:hover p {
  text-decoration: underline;
}

.filter-btns {
  display: flex;
  align-items: center;
  position: relative !important;
  top: 4.2rem !important;
}

:deep(.v-card .v-card-title) {
  display: grid;
  grid-template-columns: 40fr 2fr;
  align-items: center;
}

.setting__btn {
  width: 3rem;
  margin: 0 auto;
  position: relative;
}

.setting-svg {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.cancel-btn {
  width: 100%;
}

.apply-btn {
  width: 100%;
}

:deep(.v-table__wrapper) {
  height: 65vh !important;
}

.table-card :deep(.v-data-table-footer__items-per-page .v-input) {
  width: 8.5rem !important;
  border: 1px solid #ababab !important;
  border-radius: 4px !important;
  height: 4rem !important;
}

:deep(.table-card .v-data-table-footer__items-per-page .v-field__outline__start) {
  border: none !important;
}

:deep(.table-card .v-data-table-footer__items-per-page .v-field__outline__end) {
  border: none !important;
}

.staff-f-margin {
  padding-left: 1rem;
}

.social-img {
  width: 3rem;
  height: 3rem;
}

.social-img img {
  width: 100%;
  height: 100%;
}

.multiple-img-div {
  position: relative;
}

.multiple-img {
  display: flex;
  align-items: center;
  padding-left: 1rem;
}

.multiple-img img {
  z-index: 1;
  height: 4rem !important;
  width: 4rem !important;
  border: 3px solid rgb(221, 221, 221);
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
  left: 3.1rem;
  border-radius: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #ffff;
  font-size: 12px;
  border: 3px solid rgb(221, 221, 221);
}

.star {
  color: rgb(245, 190, 24);
  cursor: pointer;
  font-size: 2.2rem;
}

.pdL-1 {
  padding-left: 1rem;
}

@media (max-width: 950px) {
  .filter-btns {
    top: 8.2rem !important;
  }

  :deep(.v-data-table-header__content) {
    font-size: var(--font-size-small) !important;
  }

  .select-service-btn {
    font-size: var(--font-size-x-small);
  }

  .review-both-btn {
    margin-left: 0 !important;
    column-gap: 1rem !important;
  }

  .select-service-btn {
    font-size: 1rem !important;
  }

  :deep(.v-table__wrapper) {
    height: calc(100vh - 20rem) !important;
  }

  .none {
    display: none !important;
  }

  .date-selector {
    display: none !important;
  }

  :deep(.v-card .v-card-title) {
    grid-template-columns: 10fr 2fr;
  }

  :deep(.v-data-table) {
    height: 82vh !important;
  }

  .using-flex {
    display: flex !important;
    flex-direction: column !important;
    height: 100vh !important;
  }

  .appointment-box {
    flex: 1;
    display: flex;
    flex-direction: column;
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

  .table-card :deep(.v-data-table-footer__items-per-page .v-input) {
    width: 8.5rem !important;
    border: 1px solid #ababab !important;
    border-radius: 4px !important;
    height: 4rem !important;
  }

  :deep(.table-card .v-data-table-footer__items-per-page .v-field__outline__start) {
    border: none !important;
  }

  :deep(.table-card .v-data-table-footer__items-per-page .v-field__outline__end) {
    border: none !important;
  }
}
</style>
<style scoped src="../../client/client.css" />
<style scoped src="../../new-appointment.css" />
<style scoped src="../../appointment/appointment.css" />
<style scoped src="./review.css" />
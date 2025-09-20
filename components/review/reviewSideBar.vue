<template>
  <div v-if="showReviewSidebar" class="side-bar-container staff-sidebar appointment-sidebar">
    <v-card style="height: 100vh">
      <div class="sidebar-header">
        <v-icon @click="closeSidebar" icon="mdi-close" size="24" color="#566A7F" />
        <p class="card-title-text">Review Details</p>
        <p />
      </div>
      <div v-for="data in feedBackDataById?.feedback">
        <div class="sidebar-card-content">
          <div class="client_ pb">
            <div class="img-bg">
              <img v-if="data?.image" :src="data?.image" class="review-img" />
            </div>
            <h4 class="name_ capitalize-first">{{ data.customer_name }}</h4>
            <p class="date_">{{ formatCreatedAt(data.added_time) }}</p>
          </div>
          <div class="client_ pb">
            <p class="staff-review_text">Staff Review</p>
            <div v-for="staff in data?.staff">
              <div class="staff_ mt-1">
                <div class="staff_detail">
                  <div v-if="!staff.image" class="N-img">
                    <p :src="staff.image" class=" capitalize-first">{{ staff.name.charAt(0) }}</p>
                  </div>
                  <img v-if="staff.image" :src="staff.image" class="staff-img" />
                  <p class="staff_name capitalize-first">{{ staff.name }}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="client_ pb">
            <p class="staff-review_text">Review Questions</p>
            <div class="list_">
              <p class="list_text">1. Please let us know the area of improvment :</p>
              <ul>
                <li v-for="(item, index) in reviewArray(data.review)" class="list_text">{{ item }}</li>
              </ul>
              <div>
                <p class="list_text">How can we improve:</p>
                <p class="list_text">{{ data.improvement_area }}</p>
              </div>
              <p class="list_text">2. Did you find our product / service easy to understand and use?</p>
            </div>
          </div>
          <div>
            <p class="staff-review_text">Salon Review</p>
            <div class="review_rating">
              <span v-for="star in Array(data.rating).fill('')" :key="star" class="filled-star star">★</span>
              <span v-for="star in Array(5 - data.rating).fill('')" :key="star" class="star">☆</span>
            </div>
            <div class="link_text">
              <a class="text-decoration" target="_blank" :href="data.review_link">{{ data.review_link }}</a>
            </div>
          </div>
        </div>
      </div>
    </v-card>
  </div>
</template>

<script setup>
import moment from 'moment';

const emit = defineEmits(["current-view-update"]);
const props = defineProps({
  currentView: { type: String, required: false },
  currentViewBack: { type: String },
  context: { type: String },
  showReviewSidebar: { type: String   },
  feedBackDataById: { type: Object },
});

const formatCreatedAt = (createdAt) => {
  return moment(createdAt).format('D MMMM YYYY, hh:mm A');
};

const reviewArray = (data) => {
  return data.split(',').map(category => category.trim());
};

const closeSidebar = () => {
  emit('close-sidebar');
};
</script>

<style scoped src="../../pages/new-appointment.css" />
<style scoped src="../../pages/client/client.css" />
<style scoped>
.admin-container {
  padding: 0.5rem 1rem;
}

.notification-dropdown {
  padding: 1rem;
  padding-top: 1rem;
}

.notification-dropdown p {
  font-size: 1.2rem;
}

.notification-dropdown h6 {
  font-size: 1rem;
  font-weight: 400;
}

.detail {
  padding: 1rem 0.5rem;
  margin-bottom: 0.5rem;
}

.sidebar-header {
  border-bottom: 1px solid #E2E2EA;
}

.img-bg {
  width: 5rem;
  height: 5rem;
  border-radius: 100%;
  background-color: #527689;
  margin: 2rem auto 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.review-img {
  width: 100%;
  height: 100%;
}

.client_ {
  border-bottom: 1px solid #E2E2EA;
}

.staff_ {
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-top: 1rem;
  padding: 0 5rem;
}

.staff-img {
  width: 20%;
}

.staff_detail {
  display: flex;
  align-items: center;
}

.text-decoration {
  text-decoration: underline !important;
}

a:active {
  color: #0062FF;
}

.name_ {
  color: var(--primary-color);
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-bold);
  text-align: center;
  margin-top: 1rem;
}

.date_ {
  color: var(--text-color);
  text-align: center;
  font-size: var(--font-size-large);
  font-weight: var(--font-weight-medium);
}

.staff-review_text {
  color: var(--primary-color);
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-medium);
  text-align: center;
  margin-top: 1.2rem;
}

.staff_name {
  color: var(--black-text-color);
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-medium);
  padding-left: 1rem;
}

.review_text {
  color: #2E3A59;
  font-size: var(--font-size-x-small);
  font-weight: var(--font-weight-normal);
  text-align: center;
  padding: 0 5rem;
  margin-top: 1rem;
}

.pb {
  padding-bottom: 2rem;
}

.list_ {
  padding: 0 2rem;
  margin-top: 1.5rem;

}

ul {
  padding-left: 2rem;
  margin: 1rem 0;
}

.list_text {
  color: var(--text-color);
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-normal);
}

.link_text {
  text-align: center;
  font-size: 11px;
}

.review_rating {
  text-align: center;
  margin-top: 1rem;
}

.mt-2 {
  margin-top: 2rem !important;
}

.mt-1 {
  margin-top: 1rem !important;
}

.N-img {
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-bold);
  border: 2px solid var(--primary-color);
  border-radius: 100%;
  width: 4rem;
  height: 4rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.star {
  color: rgb(245, 190, 24);
  cursor: pointer;
  font-size: 2.2rem;
}

@media (max-width: 950px) {
  .sidebar-card-content {
    padding: 1rem 0 6rem 0;
    height: 100vh;
    overflow: scroll;
  }
}
</style>
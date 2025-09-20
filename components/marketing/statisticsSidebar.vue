<template>
  <div v-if="showReviewSidebar" class="side-bar-container staff-sidebar appointment-sidebar">
    <v-card style="height: 100vh">
      <div class="sidebar-header">
        <v-icon @click="closeSidebar" icon="mdi-keyboard-backspace" size="24" color="#566A7F" />
        <p class="card-title-text">Statistics</p>
        <p />
      </div>
      <div>
        <div class="sidebar-card-content">
          <div class="card flex justify-content-center">
            <Chart type="pie" :data="chartData" :options="chartOptions" class="w-full md:w-30rem" />
          </div>
          <div class="sidebar-card-main">
            <div class="sidebarContent">
              <h2 class="customerHeading">Customers</h2>
              <h2 class="customerHeading textRight">Read Status</h2>
              <h2 class="customerHeading textRight">Status</h2>
            </div>
            <div class="contentBox-">
              <div class="customer_">
                <div class="customerDetails-" v-for="cust in props.items">
                  <div class="customerDetails">
                    <div class="customerImgBox">
                      <img src="~/assets/images/user.jpg" class="customerImg" />
                    </div>
                    <p class="customerName-">{{ cust.customer.name }}</p>
                  </div>
                  <div class="status_">
                    <p class="statusText statusUnseen">Unread</p>
                  </div>
                  <div class="status_">
                    <p class="statusText statusUnseen" v-if="cust.status == 'Pending'">Undelivered</p>
                    <p class="statusText statusReceive" v-if="cust.status != 'Pending'">Delivered</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </v-card>
  </div>
</template>

<script setup>
const emit = defineEmits(["close-sidebar"]);

const props = defineProps({
  showReviewSidebar: { type: String },
  items: { type: Object },
});

const closeSidebar = () => {
  emit('close-sidebar');
};
</script>

<style scoped src="../../pages/new-appointment.css" />
<style scoped src="../../pages/client/client.css" />
<style scoped>
.sidebarContent {
  display: grid;
  grid-template-columns: 2fr 2fr 2fr;
}

.status_ {
  text-align: end;
}

.customerHeading {
  font-size: var(--font-size-large);
  font-weight: var(--font-weight-bold);
  color: var(--primary-color);
  border-bottom: 0.1rem solid var(--border-color);
  padding-bottom: 1rem;
  margin-bottom: 2rem;
}

.customerImgBox {
  width: 4rem;
  height: 3rem;
  border-radius: 100%;
}

.customerImg {
  width: 100%;
  height: 100%;
  border-radius: 100%
}

.customerDetails- {
  align-items: center;
  padding-bottom: 3rem;
  display: grid;
  grid-template-columns: 2fr 2fr 2fr;
  column-gap: 2rem;
}

.customerDetails {
  display: flex;
  align-items: center;
  column-gap: 1rem;
}

.customerName- {
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-normal);
  color: var(--black-text-color);
}

.statusText {
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-semibold);
  color: var(--green);
}

.statusUnseen {
  color: #F5BE18 !important;
}

.statusReceive {
  color: #0062FF !important;
}

.textRight {
  text-align: end
}

@media (max-width: 950px) {
  .sidebar-card-content {
    padding: 1rem 0 6rem 0;
    height: 100vh;
    overflow: scroll;
  }
}
</style>
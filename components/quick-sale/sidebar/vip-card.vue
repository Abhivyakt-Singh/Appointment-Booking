<template>
  <!-- Main VIP card container with dynamic membership/package display -->
  <div class="vip-card ai-c jc-sb">
    <div>
      <!-- Membership name display -->
      <h3 class="vip-text" v-if="type == 0">{{ membershipDetails.memerbship_name }}</h3>
      <!-- Package name display -->
      <h3 class="vip-text" v-if="type == 1">{{ membershipDetails.package_name }}</h3>

      <!-- Active status and billing information -->
      <div class="ai-c active-text">
        <p class="active-status ai-c">
          <!-- Active status indicator -->
          <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
            <circle cx="4" cy="4" r="4" fill="#47C43C" />
          </svg>
          Active
        </p>
        <!-- Next billing date -->
        <p>Next Billing {{ membershipDetails?.next_billing }}</p>
      </div>

      <!-- Package purchase date (shown only for packages) -->
      <div class="ai-c active-text" v-if="type == 1">
        <p>Purchased on: 25 Feb, 2023</p>
      </div>
    </div>

    <!-- VIP badge image -->
    <div class="vip-img">
      <img src="~/assets/images/vip.png" />
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  membershipDetails: { type: Object, required: true },  // Contains membership/package details
  type: { type: String }  // Determines display type (0: membership, 1: package)
});
</script>

<style scoped>
.vip-card {
  border-radius: 0.625rem;
  border: 1px solid #E2E2EA;
  width: 100%;
  padding: 1.81rem !important;
  margin: 1rem 0 2.5rem 0;
  display: flex;
}

.active-status {
  column-gap: 0.5rem;
  display: flex !important;
  border-right: 1px solid #566A7F;
  margin-right: 0.5rem;
  padding-right: 0.5rem;
}

.active-text p {
  color: #566A7F;
  font-size: 1rem;
  font-weight: 400;
}

.vip-text {
  color: #566A7F;
  font-size: 1.4rem;
  font-weight: 700;
}

.vip-img {
  width: 2.5rem;
  height: 2.5rem;
}

.vip-img img {
  width: 100%;
  height: 100%;
}

.service_list {
  margin: 0 !important;
}

.active-text {
  display: flex !important;
  padding-top: 0.8rem;
}

.apply_text {
  color: #566A7F;
  font-size: 1.1rem;
  font-weight: 500;
  text-decoration-line: underline;
  cursor: pointer;
}

.vip-card {
  border-radius: 0.625rem;
  border: 1px solid #E2E2EA;
  width: 100%;
  padding: 1.81rem !important;
  margin: 1rem 0 2.5rem 0;
}

.active-status {
  column-gap: 0.5rem;
  display: flex !important;
  border-right: 1px solid #566A7F;
  margin-right: 0.5rem;
  padding-right: 0.5rem;
}

.active-text p {
  color: #566A7F;
  font-size: 1rem;
  font-weight: 400;
}

.vip-text {
  color: #566A7F;
  font-size: 1.4rem;
  font-weight: 700;
}

.vip-img {
  width: 2.5rem;
  height: 2.5rem;
}

.vip-img img {
  width: 100%;
  height: 100%;
}

.service_list {
  margin: 0 !important;
}

.active-text {
  display: flex !important;
  padding-top: 0.8rem;
}

.apply_text {
  color: #566A7F;
  font-size: 1.1rem;
  font-weight: 500;
  text-decoration-line: underline;
  cursor: pointer;
}
</style>
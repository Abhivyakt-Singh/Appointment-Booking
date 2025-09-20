<template>
  <div class="main bg-color">
    <MobileHeader title="Memberships" fromPage="/setting" />

    <div class="card-container">
      <NuxtLink to="/setting">
        <v-icon icon="mdi-close" color="#000" size="24" class="close-icon" />
      </NuxtLink>
      <div class="card-main position-relative">
        <div class="business-setting">
          <h1 class="text-center title">Memberships</h1>
          <div class="setting-container">
            <NuxtLink to="/setting/membership/manage-membership">
              <div>
                <img src="~/assets/images/setting-icons/membership-icon.png" alt="business-icon" class="icon" />
                <div>
                  <h2>Manage Membership</h2>
                  <p>Manage & Create New Membership</p>
                </div>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container">
            <NuxtLink to="/setting/membership/purchase-membership">
              <div>
                <img src="~/assets/images/setting-icons/membership-icon.png" alt="business-icon" class="icon" />
                <div>
                  <h2>Purchased Membership</h2>
                  <p>Show the list of Purchased Membership</p>
                </div>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";

definePageMeta({ layout: false });
useHead({ title: "Settings/Membership" });
</script>

<style scoped src="../setting.css" />
<style scoped src="../business-setting/business-setting.css" />
<style scoped>
@media (max-width: 950px) {
  .setting-container a div {
    flex-wrap: wrap;
  }

  .setting-container h2 {
    padding-left: 0;
    font-size: var(--font-size-medium) !important;
  }

  .setting-container p {
    font-size: var(--font-size-xx-small) !important;
  }

  .setting-container {
    height: 7rem;
  }
}
</style>
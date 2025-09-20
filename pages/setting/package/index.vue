<template>
  <div class="main bg-color">
    <MobileHeader title="Packages" fromPage="/setting" />
    <div class="card-container">
      <NuxtLink to="/setting">
        <v-icon icon="mdi-close" color="#000" size="24" class="close-icon" />
      </NuxtLink>
      <div class="card-main position-relative">
        <div class="business-setting">
          <h1 class="text-center title">Packages</h1>
          <div class="setting-container">
            <NuxtLink to="/setting/package/manage-package">
              <div>
                <img src="~/assets/images/setting-icons/package-icon.png" alt="business-icon" class="icon" />
                <div>
                  <h2>Manage Packages</h2>
                  <p>Manage & Create New Packages</p>
                </div>
              </div>
              <v-icon icon="mdi-chevron-right" size="26" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container">
            <NuxtLink to="/setting/package/purchase-package">
              <div>
                <img src="~/assets/images/setting-icons/package-icon.png" alt="business-icon" class="icon" />
                <div>
                  <h2>Purchased Packages</h2>
                  <p>Show the list of Purchased Packages</p>
                </div>
              </div>
              <v-icon icon="mdi-chevron-right" size="26" color="#566A7F" />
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
useHead({ title: "Settings/Package" });
</script>

<style scoped>
@media (max-width: 950px) {
  .setting-container a div {
    flex-wrap: wrap;
  }

  .setting-container h2 {
    padding-left: 0 !important;
    font-size: var(--font-size-medium) !important;
  }

  .setting-container p {
    font-size: var(--font-size-xx-small);
  }

  .setting-container {
    height: 7rem;
  }
}
</style>
<style scoped src="../setting.css" />
<style scoped src="../business-setting/business-setting.css" />
<template>
  <div class="main bg-color">
    <MobileHeader title="Payroll" fromPage="/setting" blank=" " />

    <div class="card-container">
      <NuxtLink to="/setting">
        <v-icon icon="mdi-close" color="#000" size="24" class="close-icon" />
      </NuxtLink>
      <div class="card-main position-relative">
        <div class="business-setting">
          <h1 class="text-center title">Payroll</h1>
          <div class="setting-container">
            <NuxtLink to="/setting/payroll/commission-profile">
              <div>
                <img src="~/assets/images/setting-icons/payroll.png" alt="business-icon" class="icon" />
                <h2>Commission Profile</h2>
              </div>
              <v-icon icon="mdi-chevron-right" size="26" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container">
            <NuxtLink to="/setting/payroll/staff-commission">
              <div>
                <img src="~/assets/images/setting-icons/payroll.png" alt="business-icon" class="icon" />
                <h2>Staff Commission</h2>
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
</script>

<style scoped src="../setting.css" />
<style scoped src="../business-setting/business-setting.css" />
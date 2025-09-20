<template>
  <div class="main bg-color">
    <MobileHeader title="Marketing" fromPage="/setting" blank=" " />
    <div class="card-container">
      <NuxtLink to="/setting">
        <v-icon icon="mdi-close" color="#000" size="24" class="close-icon" />
      </NuxtLink>
      <div class="card-main position-relative">
        <div class="business-setting">
          <h1 class="text-center title">Marketing</h1>
          <div class="setting-container">
            <NuxtLink @click="navCheck('push_marketing', 'marketing/push-notification-marketing')">
              <div>
                <img src="~/assets/images/setting-icons/push.png" alt="business-icon" class="icon" />
                <h2>Push Notification Marketing</h2>
              </div>
              <v-icon icon="mdi-chevron-right" size="26" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container disabledDiv" style="background-color: rgb(204,204,204, .5) !important">
            <NuxtLink @click="navCheck('sms_marketing', '')">
              <div>
                <img src="~/assets/images/setting-icons/sms.png" alt="business-icon" class="icon" />
                <h2>SMS Marketing</h2>
              </div>
              <v-icon icon="mdi-chevron-right" size="26" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container disabledDiv" style="background-color: rgb(204,204,204, .5) !important">
            <NuxtLink @click="navCheck('email_marketing', '')">
              <div>
                <img src="~/assets/images/setting-icons/marketing.png" alt="business-icon" class="icon" />
                <h2>Email Marketing</h2>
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
import { useToasterStore } from "@/store/toaster";

const toasterStore = useToasterStore();

definePageMeta({ layout: false })
useHead({ title: "Setting/Marketing" });

const navCheck = (isPermissionGrant, link) => {
  if (link == '') {
    return;
  }
  if (isPermissionGrantHandler(isPermissionGrant)) {
    navigateTo(link)
  } else {
    toasterStore.error({ text: "Not enough permission" });
  }
}
</script>

<style scoped>
.disabledDiv {
  cursor: auto !important;
  border: 1px solid rgb(204, 204, 204, .5) !important;
}
</style>
<style scoped src="../../setting/setting.css" />
<style scoped src="../business-setting/business-setting.css" />
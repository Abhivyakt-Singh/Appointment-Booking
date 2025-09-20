<template>
  <div class="main bg-color">
    <MobileHeader title="Business setting" fromPage="/setting" blank=" " />

    <div class="card-container">
      <NuxtLink to="/setting">
        <v-icon icon="mdi-close" color="#000" size="24" class="close-icon" />
      </NuxtLink>
      <div class="card-main position-relative">
        <div class="business-setting">
          <h1 class="text-center title">Business Setting</h1>
          <div class="setting-container"
            @click="navCheck(isPermissionGrantHandler('edit_business_details'), '/setting/business-detail')">
            <NuxtLink>
              <div>
                <img src="~/assets/images/setting-icons/business-icon.png" alt="business-icon" class="icon" />
                <h2>Business Details</h2>
              </div>
              <v-icon icon="mdi-chevron-right" size="26" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container"
            @click="navCheck(isPermissionGrantHandler('view_location'), '/setting/location')">
            <NuxtLink>
              <div>
                <img src="~/assets/images/setting-icons/location.png" alt="business-icon" class="icon" />
                <h2>Locations</h2>
              </div>
              <v-icon icon="mdi-chevron-right" size="26" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container"
            @click="navCheck(isPermissionGrantHandler('edit_frontend_booking'), '/setting/front-end-booking')">
            <NuxtLink>
              <div>
                <img src="~/assets/images/setting-icons/ui.png" alt="business-icon" class="icon" />
                <h2>Frontend Booking Setting</h2>
              </div>
              <v-icon icon="mdi-chevron-right" size="26" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container"
            @click="navCheck(isPermissionGrantHandler('edit_calendar_settings'), '/setting/calender-setting')">
            <NuxtLink>
              <div>
                <img src="~/assets/images/setting-icons/calender.png" alt="business-icon" class="icon" />
                <h2>Calendar Setting</h2>
              </div>
              <v-icon icon="mdi-chevron-right" size="26" color="#566A7F" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
  <ToastModal />
</template>

<script>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import { useToasterStore } from "@/store/toaster";
import ToastModal from "@/components/toast-modal";

definePageMeta({ layout: false });

export default {
  components: {
    MobileHeader,
    ToastModal
  },
  data() {
    return {
      toasterStore: useToasterStore()
    }
  },
  setup() {
    useHead({ title: "Settings/Business Setting" });
  },
  methods: {
    navCheck(isPermissionGrant, link) {
      if (isPermissionGrant) {
        navigateTo(link)
      } else {
        this.toasterStore.error({ text: "Not enough permission" });
      }
    },
  }
};
</script>

<style scoped src="../setting.css" />
<style scoped src="./business-setting.css" />
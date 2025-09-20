<template>
  <div class="main">
    <div v-if="isLoading">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <v-form v-else class="main" @submit.prevent="onSubmitHandler">
      <Header fromPage="Setting" title="Business Setting" subtitle="Frontend Booking Setting" btnContained="Save"
        btnContainedType="submit" toPage="/setting/business-setting/" centerPage="/setting/business-setting"
        :crossIcon="true" :headerBtnContain="true" />
      <MobileHeader title="Frontend Booking Setting" fromPage="/setting" blank=" " />
      <div class="card-container">
        <div class="card-main">
          <div class="content-container">
            <div class="info-left">
              <h5 class="">General Settings</h5>
              <p>Choose booking interval.and guest checkout setting</p>
            </div>
            <v-card class="input-card">
              <div class="input-container__ mtInput">
                <div class="toggle-box">
                  <v-switch v-model.number="settings.guest_checkout" :true-value="1" :false-value="0" inset
                    color="#00be70" class="custom-switch">
                    <template v-slot:label>
                      <p class="input__label">Enable guest checkout</p>
                    </template>
                  </v-switch>
                </div>
                <div class="input-box__">
                  <v-select label="Booking Interval" variant="outlined" class="" type="text" id="Input"
                    v-model="settings.booking_interval" density="comfortable" :items="intervalSlot" />
                </div>
              </div>
              <div class="input-container">
                <div class="switch-main">
                  <div class="switch-container">
                    <v-switch v-model.number="settings.enable_signup" :true-value="1" :false-value="0" inset
                      color="#00be70" class="custom-switch">
                      <template v-slot:label>
                        <p class="input__label">Enable register login</p>
                      </template>
                    </v-switch>
                  </div>
                  <div class="switch-container">
                    <v-switch v-model.number="settings.staff_selection" :true-value="1" :false-value="0" inset
                      color="#00be70" class="custom-switch">
                      <template v-slot:label>
                        <p class="input__label">Enable staff selection</p>
                      </template>
                    </v-switch>
                    <v-switch v-model.number="settings.enable_dynamic_slot" :true-value="1" :false-value="0" inset
                      color="#00be70" class="custom-switch">
                      <template v-slot:label>
                        <p class="input__label">Enable dynamic slot</p>
                      </template>
                    </v-switch>
                  </div>
                </div>
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5 class="">Social Login</h5>
              <p>Enter your social account details for third party authentication </p>
            </div>
            <v-card class="input-card booking-input-card">
              <div>
                <div class="facebook_">
                  <div class="facebook__img">
                    <img src="../../../assets/images/setting-icons/facebook.png" class="fb-img" />
                    <p class="facebook-text">Facebook</p>
                  </div>
                  <div class="link_">
                    <div style="display: flex; align-items: center; column-gap: 2rem">
                      <div class="toggle-box">
                        <v-switch v-model.number="settings.facebook_login_enable" :true-value="1" :false-value="0" inset
                          color="#00be70" class="custom-switch"></v-switch>
                        &nbsp;&nbsp;
                        <p class="switch-text"
                          :class="{ on: settings.facebook_login_enable == 1, off: settings.facebook_login_enable == 0 }">
                          {{ settings.facebook_login_enable == 1 ? "Enable" : "Disable" }}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-if="false">
                  <div>
                    <div class="input-container-">
                      <v-text-field class="details-input" density="comfortable" color="#002478" label="App ID"
                        variant="outlined" v-model="settings.facebook_app_id" />
                    </div>
                    <div class="input-container-">
                      <v-text-field class="details-input" density="comfortable" color="#002478" label="App Secret"
                        variant="outlined" v-model="settings.facebook_secret_key" />
                    </div>
                  </div>
                </div>
              </div>
              <div style="margin-top: 2rem;">
                <div class="facebook_">
                  <div class="facebook__img">
                    <img src="../../../assets/images/setting-icons/google.png" class="fb-img" />
                    <p class="facebook-text">Google</p>
                  </div>
                  <div class="link_">
                    <div style="display: flex; align-items: center; column-gap: 2rem">
                      <div class="toggle-box">
                        <v-switch v-model.number="settings.google_login_enable" :true-value="1" :false-value="0" inset
                          color="#00be70" class="custom-switch"></v-switch>
                        &nbsp;&nbsp;
                        <p class="switch-text"
                          :class="{ on: settings.google_login_enable == 1, off: settings.google_login_enable == 0 }">
                          {{ settings.google_login_enable == 1 ? "Enable" : "Disable" }}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-if="false">
                  <div>
                    <div class="input-container-">
                      <v-text-field class="details-input" density="comfortable" color="#002478" label="Web Client ID"
                        variant="outlined" v-model="settings.google_client_key" />
                    </div>
                    <div class="input-container-">
                      <v-text-field class="details-input" density="comfortable" color="#002478"
                        label="Web Client Secret" variant="outlined"
                        v-model="settings.google_secret_key" />
                    </div>
                  </div>
                </div>
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5 class="">Booking Url</h5>
            </div>
            <v-card class="input-card booking-input-card">
              <div>
                <div class="facebook_">
                  <div class="url-box">{{ settings.booking_uri }}</div>
                  <v-btn icon class="copy-btn" @click="copyToClipboard(settings.booking_uri)">
                    <v-icon>mdi-content-copy</v-icon>
                  </v-btn>
                </div>
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5 class="">Deposits</h5>
              <p>Assign services and their deposit percentage </p>
            </div>
            <v-card class="input-card">
              <div class="toggle-box">
                <v-switch v-model.number="settings.deposit_enable" :true-value="1" :false-value="0" inset
                  color="#00be70" class="custom-switch">
                  <template v-slot:label>
                    <p class="input__label">Payment (deposit) required</p>
                  </template>
                </v-switch>
              </div>
              <div class="services_box" v-if="settings.deposit_enable == 1">
                <p class="service-text">Assign Services</p>
                <AddService cardText="" @click="handleCurrentViewClick" />
              </div>
            </v-card>
            <div class="Save">
              <v-btn class="btn-containined hide-desktop">Save </v-btn>
            </div>
          </div>
        </div>
        <ServiceSideBar :showReviewSidebar="showReviewSidebar" @close-sidebar="handleCloseSidebar" />
        <template v-if="serviceStore.isOpen">
          <ServiceModal @getSelectedServicesEmit="getSelectedServicesEmit" :existedServices="selectedServices" />
        </template>
      </div>
      <StickyBottom />
    </v-form>
  </div>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import ServiceSideBar from "../../../components/setting/serviceSideBar.vue";
import AddService from "../../../components/service/add-services.vue";
import { useServiceStore } from "@/store/service";
import { useToasterStore } from "@/store/toaster";
import ServiceModal from "@/modals/serviceModal";

definePageMeta({ layout: false });
useHead({ title: "Setting/Frontend Booking" });

const serviceStore = useServiceStore();
const toasterStore = useToasterStore();
const router = useRouter();
const { getFrontendSettings, updateFrontendSettings } = useFrontendSettings();
const showReviewSidebar = ref(false);
const selectedServices = ref([]);
const isLoading = ref(false);
const settings = ref({
  guest_checkout: 0,
  booking_interval: '',
  enable_signup: 0,
  staff_selection: 0,
  enable_dynamic_slot: 0,
  google_login_enable: 0,
  google_client_key: '',
  google_secret_key: '',
  facebook_login_enable: 0,
  facebook_app_id: '',
  facebook_secret_key: '',
  deposit_enable: 0,
  booking_uri: ''
});

const intervalSlot = [
  { title: '5 Min', value: 5 },
  { title: '10 Min', value: 10 },
  { title: '15 Min', value: 15 },
  { title: '20 Min', value: 20 },
  { title: '25 Min', value: 25 },
  { title: '30 Min', value: 30 },
  { title: '35 Min', value: 35 },
  { title: '40 Min', value: 40 },
  { title: '45 Min', value: 45 },
  { title: '50 Min', value: 50 },
  { title: '55 Min', value: 55 },
  { title: '60 Min', value: 60 },
  { title: '65 Min', value: 65 },
  { title: '70 Min', value: 70 },
  { title: '75 Min', value: 75 },
  { title: '80 Min', value: 80 },
  { title: '85 Min', value: 85 },
  { title: '90 Min', value: 90 },
  { title: '95 Min', value: 95 },
  { title: '100 Min', value: 100 },
  { title: '105 Min', value: 105 },
  { title: '110 Min', value: 110 },
  { title: '115 Min', value: 115 },
  { title: '120 Min', value: 120 },
  { title: '125 Min', value: 125 },
  { title: '130 Min', value: 130 },
  { title: '135 Min', value: 135 },
  { title: '140 Min', value: 140 },
  { title: '145 Min', value: 145 },
  { title: '150 Min', value: 150 },
  { title: '155 Min', value: 155 },
  { title: '160 Min', value: 160 },
  { title: '165 Min', value: 165 },
  { title: '170 Min', value: 170 },
  { title: '175 Min', value: 175 },
  { title: '180 Min', value: 180 },
  { title: '185 Min', value: 185 },
  { title: '190 Min', value: 190 },
  { title: '195 Min', value: 195 },
  { title: '200 Min', value: 200 },
  { title: '205 Min', value: 205 },
  { title: '210 Min', value: 210 },
  { title: '215 Min', value: 215 },
  { title: '220 Min', value: 220 },
  { title: '225 Min', value: 225 },
  { title: '230 Min', value: 230 },
  { title: '235 Min', value: 235 },
  { title: '240 Min', value: 240 }
];

const onSubmitHandler = async () => {
  const { status } = await updateFrontendSettings(settings.value);
  if (status) {
    toasterStore.success({ text: "Settings Successfully" });
    router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
};

const copyToClipboard = (copyItem) => {
  const el = document.createElement('textarea')
  el.value = copyItem
  document.body.appendChild(el)
  el.select()
  document.execCommand('copy')
  document.body.removeChild(el);
  toasterStore.success({ text: "Copied Successfully" });
}

const handleCurrentViewClick = () => {
  showReviewSidebar.value = !showReviewSidebar.value;
};

const handleCloseSidebar = () => {
  showReviewSidebar.value = false;
};

onBeforeMount(async () => {
  isLoading.value = true;
  const { data, business } = await getFrontendSettings();
  settings.value = {
    guest_checkout: data.guest_checkout,
    booking_interval: data.booking_interval,
    enable_signup: data.enable_signup,
    staff_selection: data.staff_selection,
    enable_dynamic_slot: data.enable_dynamic_slot,
    google_login_enable: data.google_login_enable,
    google_client_key: data.google_client_key,
    google_secret_key: data.google_secret_key,
    facebook_login_enable: data.facebook_login_enable,
    facebook_app_id: data.facebook_app_id,
    facebook_secret_key: data.facebook_secret_key,
    deposit_enable: data.deposit_enable,
    booking_uri: business.booking_uri
  };
  isLoading.value = false;
});
</script>

<style scoped>
.main {
  overflow: hidden;
}

.url-box {
  font-size: 1.7rem;
}

.switch-text {
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-medium);
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

:deep(.custom-switch .v-input__control) {
  grid-area: auto !important;
}

.on {
  color: #00be70;
}

.off {
  color: var(--red-font);
}

.switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 24px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--text-color);
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 2px;
  bottom: 3px;
  background-color: var(--card-background-color);
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

input:checked+.slider {
  background-color: var(--primary-color);
}

input:focus+.slider {
  box-shadow: 0 0 1px var(--pink-color);
}

input:checked+.slider:before {
  transform: translateX(19px);
}

.slider.round {
  border-radius: 34px;
  width: 42px;
  height: 24px;
}

.slider.round:before {
  border-radius: 50%;
}

.toggle-box {
  display: flex;
  align-items: center;
  width: 87px
}

.fb-img {
  width: 3.6rem;
  height: 3.6rem;
}

:deep(.copy-btn) {
  display: flex;
  align-items: center;
}
</style>
<style scoped src="../../client/add-client/add-client.css" />
<style scoped src="./front-end-booking.css" />
<style scoped src="../location/location.css" />
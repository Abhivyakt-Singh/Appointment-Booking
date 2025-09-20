<template>
  <div class="main bg-color">
    <CalendarHeader v-if="!isMobile" />
    <div class="settings">
      <div class="setting-user">
        <div class="user_icon">
          <img v-if="userStore?.user?.staff?.image" :src="userStore?.user?.staff?.image" alt="" />
          <div class="dp" v-else>{{ userStore?.user?.staff?.name?.[0] }}</div>
          <div>
            <h2>{{ userStore?.user?.staff?.name }}</h2>
            <p>Profile Settings</p>
          </div>
        </div>
        <NuxtLink to="/my-account">
          <v-icon icon="mdi-application-edit-outline" size="22" color="#fff" />
        </NuxtLink>
      </div>
    </div>
    <div class="card-container setting-card-container ForMobile__">
      <div style="flex: 1">
        <div class="setting">
          <div class="setting-container hide-desktop mmT">
            <NuxtLink @click="navCheck('products', '/product')">
              <div>
                <img src="../../assets/images/setting-icons/product.png" alt="business-icon" class="icon" />
                <h2>Products</h2>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container hide-desktop">
            <NuxtLink @click="navCheck('service', 'services')">
              <div>
                <img src="../../assets/images/setting-icons/ser-img.png" alt="business-icon" class="icon" />
                <h2>Services</h2>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container hide-desktop">
            <NuxtLink @click="navCheck('staff', '/staff')">
              <div>
                <img src="~/assets/images/setting-icons/staff.png" alt="business-icon" class="icon" />
                <h2>Staffs</h2>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container hide-desktop">
            <NuxtLink @click="navCheck('appointment', '/appointment')">
              <div>
                <img src="~/assets/images/setting-icons/appntmt.png" alt="business-icon" class="icon" />
                <h2>Appointments</h2>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row">
            <NuxtLink @click="navCheck('business-settings', '/setting/business-setting/')">
              <div>
                <img src="~/assets/images/setting-icons/business-icon.png" alt="business-icon" class="icon" />
                <h2>Business Settings</h2>
                <p>Manage settings such as your business name & time zone</p>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row">
            <NuxtLink @click="navCheck('add-ons', '/setting/add-ons')">
              <div>
                <img src="~/assets/images/setting-icons/add-on-icon.png" alt="business-icon" class="icon" />
                <h2>Add-ons</h2>
                <p>Create Add-on services that compliment your existing services</p>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row">
            <NuxtLink @click="navCheck('resource', '/setting/resource')">
              <div>
                <img src="~/assets/images/setting-icons/support-icon.png" alt="business-icon" class="icon" />
                <h2>Resources</h2>
                <p>Setup bookable resources such as rooms, equipment & services</p>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row">
            <NuxtLink @click="navCheck('package', '/setting/package')">
              <div>
                <img src="~/assets/images/setting-icons/package-icon.png" alt="business-icon" class="icon" />
                <h2>Packages</h2>
                <p>Create service bundles, customize pricing & more</p>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row">
            <NuxtLink @click="navCheck('membership', '/setting/membership')">
              <div>
                <img src="~/assets/images/setting-icons/membership-icon.png" alt="business-icon" class="icon" />
                <h2>Memberships</h2>
                <p>Configure membership plans, pricing & member perks</p>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row">
            <NuxtLink @click="navCheck('gift-card', '/setting/gift-card')">
              <div>
                <img src="~/assets/images/setting-icons/gift-card.png" alt="business-icon" class="icon" />
                <h2>Gift Cards</h2>
                <p>Add, edit & delete types of Gift card available for sale</p>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row">
            <NuxtLink @click="navCheck('discount', '/setting/discount')">
              <div>
                <img src="~/assets/images/setting-icons/discount-icon.png" alt="business-icon" class="icon" />
                <h2>Discounts</h2>
                <p>Add, edit & delete discount</p>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row">
            <NuxtLink @click="navCheck('notification', '/setting/notification')">
              <div>
                <img src="~/assets/images/setting-icons/notification-icon.png" alt="business-icon" class="icon" />
                <h2>Notifications</h2>
                <p>Review messages sent to clients about their appointments</p>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row">
            <NuxtLink @click="navCheck('gallery', '/setting/gallery')">
              <div>
                <img src="~/assets/images/setting-icons/gallary-icon.png" alt="business-icon" class="icon" />
                <h2>Gallery</h2>
                <p>Add, edit & delete gallery images</p>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row">
            <NuxtLink @click="navCheck('review', '/setting/review')">
              <div>
                <img src="~/assets/images/setting-icons/review-icon.png" alt="business-icon" class="icon" />
                <h2>Reviews</h2>
                <p>Review Management</p>
              </div>

              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row"
            v-if="userStore.user.role.id == 1 || userStore.user.role.id == 2">
            <NuxtLink to="/setting/role-permission">
              <div>
                <img src="~/assets/images/setting-icons/user-icon.png" alt="business-icon" class="icon" />
                <h2>Role / Permission</h2>
                <p>Set up the permissons and role</p>
              </div>

              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row">
            <NuxtLink @click="navCheck('marketing', '/setting/marketing')">
              <div>
                <img src="~/assets/images/setting-icons/marketing.png" alt="business-icon" class="icon" />
                <h2>Marketing</h2>
                <p>Manage sms,email and push notification marketing</p>
              </div>

              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row disabledDiv">
            <NuxtLink @click="navCheck('payroll', '/setting/payroll')" :disabled="isDisabled">
              <div>
                <img src="~/assets/images/setting-icons/payroll-icon.png" alt="business-icon" class="icon" />
                <h2>Payroll</h2>
                <p>Setup the calculation of commissions for team members</p>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row disabledDiv">
            <NuxtLink @click="navCheck('reward-point', '/setting/reward-point')" :disabled="isDisabled">
              <div>
                <img src="~/assets/images/setting-icons/reward-point-icon.png" alt="business-icon" class="icon" />
                <h2>Reward Points</h2>
                <p>Setup the reward points</p>
              </div>
              <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container settings_options_row">
            <div>
              <NuxtLink @click="navCheck('promocode', '/setting/promo-code')" :disabled="isDisabled">
                <div>
                  <img src="~/assets/images/setting-icons/promocode-icon.png" alt="business-icon" class="icon" />
                  <h2>Promo Codes</h2>
                  <p>Setup the promo code with the some condition</p>
                </div>
                <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
              </NuxtLink>
            </div>
          </div>
          <div class="setting-container settings_options_row ">
            <div class="">
              <NuxtLink @click="navCheck('report', '/setting/report/service-product-sales-staff')">
                <div>
                  <img src="~/assets/images/setting-icons/report-icon.png" alt="business-icon" class="icon" />
                  <h2>Reports</h2>
                  <p>View & download reports</p>
                </div>
                <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
              </NuxtLink>
            </div>
          </div>
          <div class="setting-container settings_options_row disabledDiv">
            <h3 class="disableText">coming soon</h3>
            <div :class="{ 'disabled-div': isDisabled }">
              <NuxtLink to="/setting/form" :disabled="isDisabled">
                <div :disabled="isDisabled">
                  <img src="~/assets/images/setting-icons/audit.png" alt="business-icon" class="icon" />
                  <h2>Forms</h2>
                  <p>Set up the permissons and role</p>
                </div>
                <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" />
              </NuxtLink>
            </div>
          </div>
          <div class="setting-container hide-desktop logout">
            <div @click="logout()">
              <div class="logout-box">
                <h2>Logout</h2>
                <v-icon icon="mdi-logout" size="22" color="#fc5a5a" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div>
      <BottomNavigation />
    </div>
  </div>
  <ToastModal />
</template>

<script>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import ToastModal from "@/components/toast-modal";
import NewHeader from "@/components/setting/newHeader.vue";
import { useAuthStore } from "@/store/auth";
import { useToasterStore } from "@/store/toaster";
import { isMobileFun } from "@/utils/isMobile";

const router = useRouter();

export default {
  components: {
    MobileHeader,
    StickyBottom,
    ToastModal,
    NewHeader,
  },
  data() {
    return {
      isMobile: isMobileFun(),
      userStore: useAuthStore(),
      toasterStore: useToasterStore()
    };
  },
  methods: {
    logout() {
      this.userStore
        .logout()
        .then((_response) => router.push("/login"))
        .catch((error) => console.log("API error", error));
    },
    navCheck(isPermissionGrant, link) {
      if (isPermissionGrantHandler(isPermissionGrant)) {
        navigateTo(link)
      } else {
        this.toasterStore.error({ text: "Not enough permission" });
      }
    }
  },
};
</script>
<script setup>
useHead({ title: "Settings" });

const isDisabled = ref(true);
</script>

<style scoped src="./setting.css" />
<style scoped>
.dp {
  margin-right: 20px;
  height: 84px;
  width: 84px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  border-radius: 100px;
  background-color: #fff;
  color: #002478;
  font-weight: bold;
}

.card-container {
  max-width: 100rem !important;
  height: calc(100vh - 7rem) !important;
}

.disabled-div {
  opacity: 0.5;
  pointer-events: none;
}

.disabledDiv {
  cursor: auto !important;
  border: 1px solid rgb(204, 204, 204, .5);
  position: relative;
}

.disabledDiv:hover {
  box-shadow: none !important;
  background-color: transparent !important;
}

.disableText {
  position: absolute;
  top: 1rem;
  right: 1rem;
  font-size: var(--font-size-x-small);
  font-weight: var(--font-weight-semibold);
  font-style: italic;
  text-transform: capitalize;
  color: #3363D2;
  background: #E8E8FD;
  opacity: 0.6;
  padding: 0.5rem 1rem;
  border-radius: 50px;
}

@media (max-width: 950px) {
  .card-container {
    height: calc(100vh - 10rem) !important;
    padding-top: 0 !important;
  }

  .settings_options_row {
    height: auto !important;
  }

  .setting-container {
    padding: 1.7rem 1.5rem !important;
    margin-bottom: 1rem;
    border-radius: 1rem;
    box-shadow: var(--shadow);
    border: none !important;
  }

  .setting {
    padding-bottom: 1rem;
    height: calc(100vh - 14rem);
    overflow-y: scroll;
  }

  .mmT {
    margin-top: 1rem;
  }

  .disableText {
    top: 1.5rem;
    right: 3.5rem;
    font-size: var(--font-size-small);
  }

  .disabledDiv:hover {
    box-shadow: var(--shadow) !important;
    background-color: transparent !important;
  }
}
</style>
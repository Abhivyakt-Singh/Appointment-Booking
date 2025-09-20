<template>
  <div class="header-container" :style="customStyle">
    <div class="header-top">
      <div class="info-left header-info">
        <NuxtLink :to="`${toPage}`">
          <h5>{{ fromPage }}</h5>
        </NuxtLink>
        <v-icon icon="mdi-chevron-right" size="22" color="#566A7F"></v-icon>
        <NuxtLink :to="`${centerPage}`">
          <h5 class="gray-text">{{ title }}</h5>
        </NuxtLink>
        <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" v-if="subtitle"></v-icon>
        <h5 class="gray-text">{{ subtitle }}</h5>
      </div>
      <div class="header-btn-container" v-if="headerBtnContain">
        <div v-if="switch" class="d-flex align-center switch-wrap">
          <v-switch :trueValue="1" :falseValue="0" :modelValue="isSwitch" @update:modelValue="(newValue) => $emit('update:isSwitch', newValue)
            "></v-switch>
          <span class="ml-3 font-weight-bold font-color">{{ switch }}</span>
        </div>
        <v-btn :loading="isDeleting" :disabled="isDeleting" color="indigo-darken-3" v-if="btnBorder" class="btn-border">
          <span class="btn-border-text" @click="$emit('onSomeDeleteHandler')">
            {{ btnBorder }}
          </span>
        </v-btn>

        <v-btn :loading="isDeleting" :disabled="isDeleting" :type="btnDeleteType" color="#FF0000" class="delete-btn"
          v-if="btndelete">
          <v-icon class="Delete-btn-size" size="26" color="#f00">mdi-delete</v-icon><span class="delete-btn-text">
            {{ btndelete }}
          </span>
        </v-btn>

        <v-btn :loading="isSubmitting" :disabled="isSubmitting" :type="btnContainedType" class="btn-containined"
          color="indigo-darken-3">
          <span class="btn-contained-text">
            {{ btnContained }}
          </span>
        </v-btn>
      </div>
    </div>
    <NuxtLink :to="`${toPage}`" v-if="crossIcon">
      <v-icon class="pointer" icon="mdi-close" size="30" color="#566A7F"></v-icon>
    </NuxtLink>
    <div class="notification-user" v-if="notificationUser">
      <div class="notification d-flex  align-center position-relative">
        <div @click="calendarStore.showNotification = !calendarStore.showNotification" class="cursor-pointer">
          <v-icon size="30" color="#566A7F">mdi-bell-outline</v-icon>
        </div>
        <div class="admin position-relative none" @click="handleUserDetail">
          <div class="admin-name cursor-pointer">
            <span v-if="authStore.user.staff.image && authStore?.user?.staff?.image != ''"><img
                :src="authStore?.user?.staff?.image" alt="" width="25" /></span>
            <span v-if="!authStore.user.staff.image || authStore?.user?.staff?.image == ''">{{
              authStore?.user?.name?.[0] }}</span>
          </div>
          <div class="admin-status"></div>
        </div>
        <div class="admin-dropdown" v-if="show">
          <div class="caret">
            <img src="~/assets/images/caret.png" alt="" />
          </div>
          <div class="admin-detail d-flex align-center col-g1">
            <div class="position-relative">
              <div class="admin-name">
                <span v-if="authStore?.user?.staff?.image != ''"><img :src="authStore?.user?.staff?.image" alt=""
                    width="25" /></span>
                <span v-if="authStore?.user?.staff?.image == ''">{{ authStore?.user?.name?.[0] }}</span>
              </div>
              <div class="admin-status"></div>
            </div>
            <div>
              <h2 class="blue-font capitalize-first">{{ authStore.user.name }}</h2>
              <p>{{ authStore?.user?.role?.name }}</p>
            </div>
          </div>
          <ul class="user-setting">
            <li>
              <NuxtLink to="/my-account">
                <img src="~/assets/images/user.png" alt="" width="24" />
                <span>User Profile</span>
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/my-account">
                <img src="~/assets/images/key.png" alt="" width="24" />
                <span>Change Password</span>
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/setting">
                <img src="~/assets/images/setting-icon.png" alt="" width="24" />
                <span>Settings</span>
              </NuxtLink>
            </li>
            <li @click="logout">
              <img src="~/assets/images/log-out.png" alt="" width="24" />
              <span class="red-font">Log out</span>
            </li>
          </ul>
        </div>
        <div @click="handleClickAway" class="calendar-click-away" v-if="show" />
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  isSubmitting: { type: Boolean },
  isDeleting: { type: Boolean },
  centerPage: { type: Boolean },
  fromPage: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  btnBorder: { type: String, required: true },
  btnContained: { type: String, required: true },
  btndelete: { type: String, required: true },
  toPage: { type: String, required: true },
  btnContainedType: { type: String, default: "button" },
  switch: { type: String, required: true },
  isSwitch: { type: Number },
  customStyle: { type: String },
  crossIcon: { type: String, required: true },
  headerBtnContain: { type: String, required: true },
  notificationUser: { type: String, required: true }
});
defineEmits(["onSubmitHandler", "onSomeDeleteHandler", "update:isSwitch"]);
</script>
<script>
import { useCalendar } from '~/store/calendar';
import { useAuthStore } from "~/store/auth";

export default {
  data() {
    return {
      authStore: useAuthStore(),
      isMobile: isMobileFun(),
      calendarStore: useCalendar(),
      selectAttribute: { dot: true },
      show: false,
      notification: false,
    }
  },
  methods: {
    logout() {
      const authStore = useAuthStore();
      const router = useRouter();
      authStore.logout().then((_response) => router.push("/login")).catch((error) => console.log("API error", error));
    },
    handleClickAway() {
      this.showCalendar = false;
      this.show = false;
      this.$emit("is-user-visible", this.show)
    },
    handleUserDetail() {
      this.show = !this.show;
      this.$emit("is-user-visible", this.show)
    }
  },
};
</script>

<style scoped src="../calendar-header/header.css" />
<style scoped>
.calendar-click-away {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.1);
  z-index: 10;
}

.header-container {
  padding: 1.1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  top: 0;
  left: 0;
  right: 0;
  box-shadow: var(--shadow);
  background-color: var(--card-background-color);
  z-index: 111111111;
}

.header-top {
  max-width: 90rem;
  background-color: white;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
}

.info-left {
  flex: 1;
  cursor: pointer;
}

.info-left h5 {
  color: #002478;
  font-size: 1.6rem;
  font-weight: 700;
}

.header-btn-container {
  display: flex;
  align-items: center;
  column-gap: 1.5rem;
}

.header-info {
  display: flex;
  align-items: center;
  column-gap: 1rem;
}

.gray-text {
  color: #566a7f !important;
}

.btn-border {
  border: 0.1rem solid rgb(255, 0, 0);
  width: 18rem;
  background: transparent !important;
  box-shadow: none !important;
}

.btn-border-text {
  font-weight: 500;
  font-size: 1.2rem;
  color: rgb(255, 0, 0);
  text-transform: capitalize;
}

.btn-containined {
  background-color: #002478;
  font-weight: 500;
  font-size: 1.2rem;
  padding: 1.6rem 2rem;
  width: 18rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-contained-text {
  color: #fff;
  text-transform: capitalize;
}

.pointer {
  cursor: pointer;
}

.switch-wrap {
  height: 0;
}

.delete-btn {
  width: 18rem;
  border: 0.063rem solid #ff0000;
  height: 3.25rem;
  background: transparent !important;
  box-shadow: none !important;
  border-radius: 0.313rem;
}

.delete-btn-text {
  color: #ff0000;
  font-size: 1.375rem;
  font-weight: 500;
  font-family: "Roboto", sans-serif;
  text-transform: capitalize;
}

@media (max-width: 950px) {
  .header-container {
    display: none;
  }
}
</style>
<template>
  <div class="header-container">
    <div class="header-top">
      <div class="info-left header-info">
        <NuxtLink :to="`${toPage}`">
          <h5>{{ fromPage }}</h5>
        </NuxtLink>
        <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" v-if="rightArrow"></v-icon>
        <NuxtLink v-if="toCenterPage" :to="`${toCenterPage}`">
          <h5 class="gray-text">{{ title }}</h5>
        </NuxtLink>
        <NuxtLink v-if="!toCenterPage">
          <h5 class="gray-text">{{ title }}</h5>
        </NuxtLink>
        <v-icon icon="mdi-chevron-right" size="22" color="#566A7F" v-if="subtitle" />
        <h5 class="gray-text">{{ subtitle }}</h5>
      </div>
    </div>
    <div class="notification d-flex align-center position-relative">
      <div @click="handleCurrentView('notification')" class="cursor-pointer bell-icon">
        <v-icon size="30" color="#566A7F">mdi-bell-outline</v-icon>
      </div>
      <div class="admin position-relative none" @click="show = !show">
        <div class="admin-name cursor-pointer">
          <span v-if="authStore.user.staff.image && authStore.user?.staff?.image != ''">
            <img :src="authStore.user?.staff?.image" alt="" width="25" />
          </span>
          <span v-if="!authStore.user.staff.image || authStore.user?.staff?.image == ''">
            {{ authStore.user.name[0].toUpperCase() }}
          </span>
        </div>
        <div class="admin-status" />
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
              <span v-if="authStore?.user?.staff?.image == ''">{{ authStore.user.name[0] }}</span>
            </div>
            <div class="admin-status" />
          </div>
          <div>
            <h2 class="blue-font">{{ authStore.user.name }}</h2>
            <p>{{ authStore.user.role.name }}</p>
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
</template>

<script>
import { useCalendar } from "~/store/calendar";
import { useAuthStore } from "~/store/auth";

export default {
  props: {
    toPage: { type: String, required: true },
    fromPage: { type: String, required: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    toCenterPage: { type: String },
    rightArrow: { type: String, required: true }
  },
  data() {
    return {
      authStore: useAuthStore(),
      calendarStore: useCalendar(),
      show: false,
    };
  },
  methods: {
    handleCurrentView(params) {
      if (params === "notification") {
        this.calendarStore.showNotification =
          !this.calendarStore.showNotification;
      }
      this.$emit("currentView", params);
    },
    logout() {
      const authStore = useAuthStore();
      const router = useRouter();
      authStore
        .logout()
        .then((_response) => router.push("/login"))
    },
    handleClickAway() {
      this.show = false;
      this.$emit("is-user-visible", this.show)
    },
  },
};
</script>

<style scoped>
.bell-icon {
  margin-right: 2rem;
}

.admin-name {
  overflow: hidden;
  width: 3.375rem;
  height: 3.375rem;
  background: #eef1f4;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: var(--font-color);
  font-weight: bold;
}

.admin-name img {
  width: 100%;
  height: 100%;
}

.calendar-click-away {
  background-color: #0000001a;
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
}

.admin-status {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: var(--green);
  position: absolute;
  right: 0;
  bottom: 0.5rem;
}

.admin-dropdown {
  position: absolute;
  width: 190px;
  bottom: -24.5rem;
  z-index: 120;
  background: #fff;
  right: 0;
  box-shadow: var(--shadow);
  right: 0.5rem;
  padding: 1rem;
}

.caret {
  position: absolute;
  top: -1.3rem;
  right: 0.4rem;
  color: #fff;
}

.admin-detail {
  margin-bottom: 2rem;
}

.user-setting li {
  list-style: none;
  padding: 0.5rem 0;
  display: flex;
  align-items: center;
  -moz-column-gap: 1rem;
  column-gap: 1rem;
  color: var(--font-color);
  font-size: 1.2rem;
  cursor: pointer !important;
}

.user-setting li a {
  padding: 0.5rem 0;
  display: flex;
  align-items: center;
  -moz-column-gap: 1rem;
  column-gap: 1rem;
  color: var(--font-color);
  font-size: 1.2rem;
}

.header-container {
  padding: 1.1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9;
  box-shadow: var(--shadow);
  background-color: #fff;
  margin-bottom: 1rem;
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

.info-left h5 {
  color: #002478;
  font-size: 1.6rem;
  font-weight: 700;
}

.user-setting li a:hover span {
  text-decoration: underline;
}

.user-setting li a:hover {
  color: #002478;
  font-weight: 600;
}

.info-left {
  flex: 1;
  cursor: pointer;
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

.pointer {
  cursor: pointer;
}

.switch-wrap {
  height: 0;
}

@media (max-width: 950px) {
  .header-container {
    display: none;
  }
}
</style>